import { NextFunction, Response } from 'express';
import { ITokenService } from '../domain/interfaces/ITokenService.js';
import { ITokenBlacklist } from '../domain/interfaces/ITokenBlacklist.js';
import { IUserRepository } from '../domain/interfaces/IUserRepository.js';
import { AuthenticatedRequest } from '../domain/types/index.js';
import { authErrors } from '../constants/index.js';

export function createAuthMiddleware(
  tokenService: ITokenService,
  userRepository: IUserRepository,
  tokenBlacklist?: ITokenBlacklist
) {
  return async (
    req: AuthenticatedRequest,
    _res: Response,
    next: NextFunction
  ): Promise<void> => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(authErrors.missingToken());
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      return next(authErrors.emptyToken());
    }

    if (tokenBlacklist?.isRevoked(token)) {
      return next(authErrors.invalidToken());
    }

    try {
      const decoded = tokenService.verify(token);

      // Hydrate live role, active status, and effective permissions from DB
      // so role updates, overrides, or revocations take effect immediately.
      const user = await userRepository.findById(decoded.userId);
      if (!user) {
        return next(authErrors.accountNoLongerExists());
      }

      if (!user.isActive) {
        return next(authErrors.userInactive());
      }

      req.user = {
        userId: user.id,
        email: user.email,
        roleId: user.roleId,
        role: user.role,
        name: user.name,
        permissions: user.permissions,
      };

      next();
    } catch (err) {
      next(err);
    }
  };
}
