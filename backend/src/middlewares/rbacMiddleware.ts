import { NextFunction, Response } from 'express';
import { AuthenticatedRequest, UserRole } from '../domain/types/index.js';
import { PermissionCode } from '../domain/rbac/permissions.js';
import { commonErrors, rbacErrors } from '../constants/index.js';

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(commonErrors.unauthorizedAccess());
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(rbacErrors.roleAccessDenied(allowedRoles, req.user.role));
    }

    next();
  };
}

/**
 * Requires ALL specified permissions to be present in the authenticated user's effective permission set.
 */
export function requirePermission(...requiredPermissions: PermissionCode[]) {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(commonErrors.unauthorizedAccess());
    }

    const userPermissions = new Set(req.user.permissions ?? []);
    const missing = requiredPermissions.filter((perm) => !userPermissions.has(perm));

    if (missing.length > 0) {
      return next(rbacErrors.missingPermissions(missing, req.user.role));
    }

    next();
  };
}

/**
 * Requires AT LEAST ONE of the specified permissions to be present.
 */
export function requireAnyPermission(...allowedPermissions: PermissionCode[]) {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(commonErrors.unauthorizedAccess());
    }

    const userPermissions = new Set(req.user.permissions ?? []);
    const hasAny = allowedPermissions.some((perm) => userPermissions.has(perm));

    if (!hasAny) {
      return next(rbacErrors.missingAnyPermission(allowedPermissions, req.user.role));
    }

    next();
  };
}
