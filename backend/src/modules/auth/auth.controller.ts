import { Request, Response } from 'express';
import { AuthService } from './auth.service.js';
import { AuthenticatedRequest } from '../../domain/types/index.js';
import { commonErrors, successMessages } from '../../constants/index.js';
import { LoginInput, RegisterInput } from './auth.schema.js';

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  login = async (req: Request, res: Response): Promise<Response> => {
    const result = await this.authService.login(req.body as LoginInput);
    return successMessages.userLoggedIn.sendResponse(res, {
      token: result.token,
      user: result.user,
      permissions: result.permissions,
    });
  };

  register = async (req: Request, res: Response): Promise<Response> => {
    const result = await this.authService.register(req.body as RegisterInput);
    return successMessages.userCreated.sendResponse(res, {
      token: result.token,
      user: result.user,
      permissions: result.permissions,
    });
  };

  getProfile = async (req: AuthenticatedRequest, res: Response): Promise<Response> => {
    if (!req.user) {
      throw commonErrors.unauthorizedAccess();
    }
    const user = await this.authService.getProfile(req.user.userId);
    return successMessages.fetchSuccess.sendResponse(res, { user });
  };

  logout = async (req: AuthenticatedRequest, res: Response): Promise<Response> => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    this.authService.logout(token);
    return successMessages.userLoggedOut.sendResponse(res);
  };
}
