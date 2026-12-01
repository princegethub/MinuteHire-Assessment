import { RequestHandler, Router } from 'express';
import { LogController } from './log.controller.js';
import { asyncHandler } from '../../core/http/asyncHandler.js';
import { requirePermission } from '../../middlewares/rbacMiddleware.js';
import { validateSchema } from '../../middlewares/validateSchema.js';
import { PERMISSIONS } from '../../domain/rbac/permissions.js';
import { getLogsQuerySchema } from './log.schema.js';

export function createLogRouter(
  controller: LogController,
  authMiddleware: RequestHandler
): Router {
  const router = Router();

  router.use(authMiddleware);

  router.get(
    '/',
    requirePermission(PERMISSIONS.LOGS_READ),
    validateSchema({ query: getLogsQuerySchema }),
    asyncHandler(controller.getLogs)
  );

  router.get(
    '/stats',
    requirePermission(PERMISSIONS.LOGS_STATS_READ),
    asyncHandler(controller.getLogStats)
  );

  return router;
}
