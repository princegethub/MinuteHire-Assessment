import { Server } from 'http';
import { ENV } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/prisma.js';
import { logger } from './core/logger/logger.js';
import { createApp } from './app.js';
import { seedDatabase } from './infrastructure/database/seed.js';

let server: Server | null = null;

async function bootstrap(): Promise<void> {
  await connectDatabase();

  if (ENV.RUN_SEED_ON_BOOT) {
    await seedDatabase();
  }

  const app = createApp();

  server = app.listen(ENV.PORT, () => {
    logger.info(`MinuteHire Backend running on http://localhost:${ENV.PORT}`);
    logger.info(`Swagger API Docs available at http://localhost:${ENV.PORT}/swagger`);
  });
}

async function shutdown(signal: string): Promise<void> {
  logger.warn(`Received ${signal}. Starting graceful shutdown...`);

  if (server) {
    await new Promise<void>((resolve) => {
      server?.close(() => resolve());
    });
    logger.info('HTTP server closed.');
  }

  await disconnectDatabase();
  process.exit(0);
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled Promise Rejection', {
    error: reason instanceof Error ? reason.message : String(reason),
  });
});
process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception', { error: err.message, stack: err.stack });
  void shutdown('uncaughtException');
});

bootstrap().catch(async (err) => {
  logger.error('Failed to start server', {
    error: err instanceof Error ? err.message : String(err),
  });
  await disconnectDatabase();
  process.exit(1);
});
