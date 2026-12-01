import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import { ENV } from './config/env.js';
import { prisma } from './config/prisma.js';
import { createContainer } from './container.js';
import { requestContext } from './middlewares/requestContext.js';
import { globalRateLimiter } from './middlewares/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js';
import { createAuthRouter } from './modules/auth/auth.routes.js';
import { createAIRouter } from './modules/ai/ai.routes.js';
import { createLogRouter } from './modules/logs/log.routes.js';
import { createRbacRouter } from './modules/rbac/rbac.routes.js';
import { swaggerDocument } from './docs/swagger.js';

export function createApp(): Express {
  const app = express();
  const container = createContainer();

  // Trust proxy for accurate rate-limiter client IP resolution behind reverse proxies
  app.set('trust proxy', 1);

  // Security headers (CSP relaxed on Swagger UI assets)
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  // CORS configuration
  app.use(
    cors({
      origin: ENV.NODE_ENV === 'production' ? ENV.FRONTEND_URL : '*',
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-Id'],
    })
  );

  // Correlation ID + structured request logging
  app.use(requestContext);

  // Body parsing with explicit size limit to mitigate payload DoS
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));

  // Global rate limiter for API routes
  app.use('/api', globalRateLimiter);

  // Health Check with live Prisma DB probe
  app.get('/api/health', async (_req: Request, res: Response) => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      res.status(200).json({
        status: 'ok',
        database: 'connected',
        timestamp: new Date().toISOString(),
        service: 'MinuteHire Assessment API',
      });
    } catch {
      res.status(503).json({
        status: 'degraded',
        database: 'disconnected',
        timestamp: new Date().toISOString(),
        service: 'MinuteHire Assessment API',
      });
    }
  });

  // Swagger OpenAPI Documentation
  app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
  app.get('/swagger.json', (_req: Request, res: Response) => {
    res.json(swaggerDocument);
  });
  app.get('/docs', (_req: Request, res: Response) => {
    res.redirect('/swagger');
  });

  // Domain API Routers
  app.use(
    '/api/auth',
    createAuthRouter(container.authController, container.authMiddleware)
  );
  app.use(
    '/api/ai',
    createAIRouter(container.aiController, container.authMiddleware)
  );
  app.use(
    '/api/admin/logs',
    createLogRouter(container.logController, container.authMiddleware)
  );
  app.use(
    '/api/rbac',
    createRbacRouter(container.rbacController, container.authMiddleware)
  );

  // Root discovery endpoint
  app.get('/', (_req: Request, res: Response) => {
    res.json({
      message: 'MinuteHire Assessment API is running',
      architecture: 'SOLID + Clean Layered + Prisma ORM + DB-Backed RBAC',
      swagger: '/swagger',
      endpoints: {
        health: '/api/health',
        auth: '/api/auth/login',
        aiChat: '/api/ai/chat',
        adminLogs: '/api/admin/logs',
        rbac: '/api/rbac/roles',
      },
    });
  });

  // 404 + Centralized Global Error Handler
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
