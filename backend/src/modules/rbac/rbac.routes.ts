import { RequestHandler, Router } from 'express';
import { RbacController } from './rbac.controller.js';
import { asyncHandler } from '../../core/http/asyncHandler.js';
import { requirePermission } from '../../middlewares/rbacMiddleware.js';
import { validateSchema } from '../../middlewares/validateSchema.js';
import { PERMISSIONS } from '../../domain/rbac/permissions.js';
import {
  roleIdParamSchema,
  syncRolePermissionsSchema,
  updateUserRoleSchema,
  userIdParamSchema,
  userPermissionOverrideSchema,
} from './rbac.schema.js';

export function createRbacRouter(
  controller: RbacController,
  authMiddleware: RequestHandler
): Router {
  const router = Router();

  router.use(authMiddleware);

  // Any authenticated user can inspect their resolved role + permission set
  router.get('/my-permissions', asyncHandler(controller.getMyPermissions));

  // Role & Permission catalog inspection (requires rbac:read)
  router.get(
    '/roles',
    requirePermission(PERMISSIONS.RBAC_READ),
    asyncHandler(controller.listRoles)
  );

  router.get(
    '/permissions',
    requirePermission(PERMISSIONS.RBAC_READ),
    asyncHandler(controller.listPermissions)
  );

  // RBAC policy mutation endpoints (requires rbac:manage)
  router.put(
    '/roles/:roleId/permissions',
    requirePermission(PERMISSIONS.RBAC_MANAGE),
    validateSchema({ params: roleIdParamSchema, body: syncRolePermissionsSchema }),
    asyncHandler(controller.syncRolePermissions)
  );

  router.patch(
    '/users/:userId/role',
    requirePermission(PERMISSIONS.RBAC_MANAGE),
    validateSchema({ params: userIdParamSchema, body: updateUserRoleSchema }),
    asyncHandler(controller.updateUserRole)
  );

  router.put(
    '/users/:userId/permissions',
    requirePermission(PERMISSIONS.RBAC_MANAGE),
    validateSchema({ params: userIdParamSchema, body: userPermissionOverrideSchema }),
    asyncHandler(controller.setUserPermissionOverride)
  );

  return router;
}
