import { Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { SuccessCodes } from './api-codes.js';

export class ApiSuccess {
  constructor(
    public readonly code: number,
    public readonly message: string,
    public readonly httpStatusCode: number
  ) {}

  public sendResponse<T extends Record<string, unknown> = Record<string, never>>(
    res: Response,
    payload?: T
  ): Response {
    return res.status(this.httpStatusCode).json({
      success: true,
      code: this.code,
      message: this.message,
      ...(payload ?? {}),
    });
  }
}

export const successMessages = {
  userLoggedIn: new ApiSuccess(
    SuccessCodes.USER_LOGGED_IN,
    'Login successful',
    StatusCodes.OK
  ),
  userCreated: new ApiSuccess(
    SuccessCodes.USER_CREATED,
    'Registration successful',
    StatusCodes.CREATED
  ),
  userLoggedOut: new ApiSuccess(
    SuccessCodes.USER_LOGGED_OUT,
    'Logged out successfully',
    StatusCodes.OK
  ),
  fetchSuccess: new ApiSuccess(
    SuccessCodes.FETCH_DONE,
    'Data fetched successfully',
    StatusCodes.OK
  ),
  aiChatSuccess: new ApiSuccess(
    SuccessCodes.AI_INTERACTION_SUCCESS,
    'AI interaction processed successfully',
    StatusCodes.OK
  ),
  rolePermissionsUpdated: new ApiSuccess(
    SuccessCodes.ROLE_PERMISSIONS_UPDATED,
    'Role permissions updated successfully',
    StatusCodes.OK
  ),
  userRoleUpdated: new ApiSuccess(
    SuccessCodes.USER_ROLE_UPDATED,
    'User role updated successfully',
    StatusCodes.OK
  ),
  userPermissionUpdated: new ApiSuccess(
    SuccessCodes.USER_PERMISSION_UPDATED,
    'User permission override applied successfully',
    StatusCodes.OK
  ),
};
