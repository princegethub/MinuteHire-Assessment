import { Response } from 'express';
import { RbacService } from './rbac.service.js';
import { AuthenticatedRequest } from '../../domain/types/index.js';
import { commonErrors, successMessages } from '../../constants/index.js';
import {
  SyncRolePermissionsInput,
  UpdateUserRoleInput,
  UserPermissionOverrideInput,
} from './rbac.schema.js';

export class RbacController {
  constructor(private readonly rbacService: RbacService) {}

  getMyPermissions = async (
    req: AuthenticatedRequest,
    res: Response
  ): Promise<Response> => {
    if (!req.user) {
      throw commonErrors.unauthorizedAccess();
    }

    return successMessages.fetchSuccess.sendResponse(res, {
      userId: req.user.userId,
      role: req.user.role,
      roleId: req.user.roleId,
      permissions: req.user.permissions,
    });
  };

  listRoles = async (_req: AuthenticatedRequest, res: Response): Promise<Response> => {
    const roles = await this.rbacService.listRoles();
    return successMessages.fetchSuccess.sendResponse(res, { roles });
  };

  listPermissions = async (
    _req: AuthenticatedRequest,
    res: Response
  ): Promise<Response> => {
    const permissions = await this.rbacService.listPermissions();
    return successMessages.fetchSuccess.sendResponse(res, { permissions });
  };

  syncRolePermissions = async (
    req: AuthenticatedRequest,
    res: Response
  ): Promise<Response> => {
    const role = await this.rbacService.syncRolePermissions(
      String(req.params.roleId),
      req.body as SyncRolePermissionsInput
    );
    return successMessages.rolePermissionsUpdated.sendResponse(res, { role });
  };

  updateUserRole = async (
    req: AuthenticatedRequest,
    res: Response
  ): Promise<Response> => {
    const user = await this.rbacService.updateUserRole(
      String(req.params.userId),
      req.body as UpdateUserRoleInput
    );
    return successMessages.userRoleUpdated.sendResponse(res, { user });
  };

  setUserPermissionOverride = async (
    req: AuthenticatedRequest,
    res: Response
  ): Promise<Response> => {
    const result = await this.rbacService.setUserPermissionOverride(
      String(req.params.userId),
      req.body as UserPermissionOverrideInput
    );
    return successMessages.userPermissionUpdated.sendResponse(res, result);
  };
}
