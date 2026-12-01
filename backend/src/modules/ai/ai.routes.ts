import { RequestHandler, Router } from 'express';
import { AIController } from './ai.controller.js';
import { asyncHandler } from '../../core/http/asyncHandler.js';
import { requirePermission } from '../../middlewares/rbacMiddleware.js';
import { aiRateLimiter } from '../../middlewares/rateLimiter.js';
import { validateSchema } from '../../middlewares/validateSchema.js';
import { PERMISSIONS } from '../../domain/rbac/permissions.js';
import { chatInteractionSchema } from './ai.schema.js';

export function createAIRouter(
  controller: AIController,
  authMiddleware: RequestHandler
): Router {
  const router = Router();

  // Protected by JWT, live DB permission check ('ai:chat'), per-user rate limit & Zod validation
  router.post(
    '/chat',
    authMiddleware,
    requirePermission(PERMISSIONS.AI_CHAT),
    aiRateLimiter,
    validateSchema({ body: chatInteractionSchema }),
    asyncHandler(controller.chatInteraction)
  );

  return router;
}
