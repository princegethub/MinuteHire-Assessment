import { RequestHandler, Router } from 'express';
import { AuthController } from './auth.controller.js';
import { asyncHandler } from '../../core/http/asyncHandler.js';
import { validateSchema } from '../../middlewares/validateSchema.js';
import { authRateLimiter } from '../../middlewares/rateLimiter.js';
import { requirePermission } from '../../middlewares/rbacMiddleware.js';
import { PERMISSIONS } from '../../domain/rbac/permissions.js';
import { loginSchema, registerSchema } from './auth.schema.js';

export function createAuthRouter(
  controller: AuthController,
  authMiddleware: RequestHandler
): Router {
  const router = Router();

  router.post(
    '/login',
    authRateLimiter,
    validateSchema({ body: loginSchema }),
    asyncHandler(controller.login)
  );

  router.post(
    '/register',
    authRateLimiter,
    validateSchema({ body: registerSchema }),
    asyncHandler(controller.register)
  );

  router.get(
    '/me',
    authMiddleware,
    requirePermission(PERMISSIONS.PROFILE_READ),
    asyncHandler(controller.getProfile)
  );

  router.post('/logout', authMiddleware, asyncHandler(controller.logout));

  return router;
}
