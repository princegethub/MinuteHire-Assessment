import { Prisma } from '@prisma/client';
import { StatusCodes } from 'http-status-codes';
import { ApiError, ErrorDetail } from '../core/errors/ApiError.js';
import {
  AIErrorCodes,
  AuthErrorCodes,
  CommonErrorCodes,
  DatabaseErrorCodes,
  RbacErrorCodes,
  ValidationErrorCodes,
} from './api-codes.js';

export const validationErrors = {
  validationFailed: (details?: ErrorDetail[], cause?: Error) =>
    new ApiError(
      ValidationErrorCodes.VALIDATION_FAILED,
      'Request validation failed.',
      StatusCodes.BAD_REQUEST,
      cause,
      details
    ),
};

export const commonErrors = {
  somethingWentWrong: (cause?: Error) =>
    new ApiError(
      CommonErrorCodes.INTERNAL_SERVER_ERROR,
      'An unexpected internal error occurred.',
      StatusCodes.INTERNAL_SERVER_ERROR,
      cause,
      undefined,
      false
    ),
  userNotFound: (cause?: Error) =>
    new ApiError(
      CommonErrorCodes.USER_NOT_FOUND,
      'User not found.',
      StatusCodes.NOT_FOUND,
      cause
    ),
  notFound: (message = 'Requested resource not found.', cause?: Error) =>
    new ApiError(
      CommonErrorCodes.NOT_FOUND,
      message,
      StatusCodes.NOT_FOUND,
      cause
    ),
  routeNotFound: (method: string, url: string, cause?: Error) =>
    new ApiError(
      CommonErrorCodes.ROUTE_NOT_FOUND,
      `Route ${method} ${url} not found.`,
      StatusCodes.NOT_FOUND,
      cause
    ),
  unauthorizedAccess: (message = 'Authentication required.', cause?: Error) =>
    new ApiError(
      CommonErrorCodes.UNAUTHORIZED_ACCESS,
      message,
      StatusCodes.UNAUTHORIZED,
      cause
    ),
  badRequest: (message = 'Invalid request.', details?: ErrorDetail[], cause?: Error) =>
    new ApiError(
      CommonErrorCodes.INVALID_REQUEST,
      message,
      StatusCodes.BAD_REQUEST,
      cause,
      details
    ),
  invalidJson: (cause?: Error) =>
    new ApiError(
      CommonErrorCodes.INVALID_JSON,
      'Malformed JSON request payload.',
      StatusCodes.BAD_REQUEST,
      cause
    ),
  rateLimitExceeded: (
    message = 'Too many requests from this IP, please try again later.',
    code: number = CommonErrorCodes.RATE_LIMIT_EXCEEDED
  ) => new ApiError(code, message, StatusCodes.TOO_MANY_REQUESTS),
};

export const authErrors = {
  invalidCredentials: (cause?: Error) =>
    new ApiError(
      AuthErrorCodes.INVALID_CREDENTIALS,
      'Invalid credentials. User not found.',
      StatusCodes.UNAUTHORIZED,
      cause
    ),
  incorrectPassword: (cause?: Error) =>
    new ApiError(
      AuthErrorCodes.INCORRECT_PASSWORD,
      'Invalid credentials. Incorrect password.',
      StatusCodes.UNAUTHORIZED,
      cause
    ),
  userInactive: (cause?: Error) =>
    new ApiError(
      AuthErrorCodes.INACTIVE_USER,
      'User account is deactivated.',
      StatusCodes.UNAUTHORIZED,
      cause
    ),
  accountNoLongerExists: (cause?: Error) =>
    new ApiError(
      AuthErrorCodes.EMAIL_NOT_REGISTERED,
      'User account no longer exists.',
      StatusCodes.UNAUTHORIZED,
      cause
    ),
  duplicateEmail: (cause?: Error) =>
    new ApiError(
      AuthErrorCodes.DUPLICATE_USER,
      'A user with this email address already exists.',
      StatusCodes.CONFLICT,
      cause
    ),
  missingToken: (cause?: Error) =>
    new ApiError(
      AuthErrorCodes.MISSING_TOKEN,
      'Authentication required. Missing or malformed token.',
      StatusCodes.UNAUTHORIZED,
      cause
    ),
  emptyToken: (cause?: Error) =>
    new ApiError(
      AuthErrorCodes.MISSING_TOKEN,
      'Authentication token is empty.',
      StatusCodes.UNAUTHORIZED,
      cause
    ),
  invalidToken: (cause?: Error) =>
    new ApiError(
      AuthErrorCodes.INVALID_TOKEN,
      'Invalid or expired authentication token.',
      StatusCodes.UNAUTHORIZED,
      cause
    ),
  tokenExpired: (cause?: Error) =>
    new ApiError(
      AuthErrorCodes.TOKEN_EXPIRED,
      'Authentication token has expired.',
      StatusCodes.UNAUTHORIZED,
      cause
    ),
  accessDenied: (message = 'Access denied. Insufficient permissions.', cause?: Error) =>
    new ApiError(
      AuthErrorCodes.ACCESS_DENIED,
      message,
      StatusCodes.FORBIDDEN,
      cause
    ),
  authRateLimitExceeded: () =>
    new ApiError(
      AuthErrorCodes.AUTH_RATE_LIMIT_EXCEEDED,
      'Too many authentication attempts. Please wait 15 minutes before retrying.',
      StatusCodes.TOO_MANY_REQUESTS
    ),
};

export const rbacErrors = {
  roleNotFound: (identifier?: string, cause?: Error) =>
    new ApiError(
      RbacErrorCodes.ROLE_NOT_FOUND,
      identifier ? `Role '${identifier}' not found.` : 'Role not found.',
      StatusCodes.NOT_FOUND,
      cause
    ),
  permissionNotFound: (code?: string, cause?: Error) =>
    new ApiError(
      RbacErrorCodes.PERMISSION_NOT_FOUND,
      code ? `Permission '${code}' not found.` : 'Permission not found.',
      StatusCodes.NOT_FOUND,
      cause
    ),
  unknownPermissions: (codes: string[], cause?: Error) =>
    new ApiError(
      RbacErrorCodes.UNKNOWN_PERMISSION,
      `Unknown permission codes: ${codes.join(', ')}`,
      StatusCodes.BAD_REQUEST,
      cause
    ),
  missingPermissions: (missing: string[], role: string, cause?: Error) =>
    new ApiError(
      RbacErrorCodes.MISSING_PERMISSION,
      `Forbidden: Missing required permission(s) [${missing.join(', ')}] for role '${role}'.`,
      StatusCodes.FORBIDDEN,
      cause
    ),
  missingAnyPermission: (allowed: string[], role: string, cause?: Error) =>
    new ApiError(
      RbacErrorCodes.MISSING_PERMISSION,
      `Forbidden: Requires one of permissions [${allowed.join(' | ')}] for role '${role}'.`,
      StatusCodes.FORBIDDEN,
      cause
    ),
  roleAccessDenied: (allowedRoles: string[], currentRole: string, cause?: Error) =>
    new ApiError(
      RbacErrorCodes.ROLE_ACCESS_DENIED,
      `Forbidden: Access requires role [${allowedRoles.join(' | ')}]. Your role is '${currentRole}'.`,
      StatusCodes.FORBIDDEN,
      cause
    ),
};

export const aiErrors = {
  rateLimitExceeded: () =>
    new ApiError(
      AIErrorCodes.AI_RATE_LIMIT_EXCEEDED,
      'AI request rate limit exceeded. Please wait a minute before sending more prompts.',
      StatusCodes.TOO_MANY_REQUESTS
    ),
  providerNotConfigured: (cause?: Error) =>
    new ApiError(
      AIErrorCodes.AI_PROCESSING_FAILED,
      'Primary AI provider is not configured.',
      StatusCodes.SERVICE_UNAVAILABLE,
      cause
    ),
};

export const databaseErrors = {
  uniqueConstraint: (cause?: Error) =>
    new ApiError(
      DatabaseErrorCodes.UNIQUE_CONSTRAINT,
      'A record with this unique identifier already exists.',
      StatusCodes.CONFLICT,
      cause
    ),
  recordNotFound: (cause?: Error) =>
    new ApiError(
      DatabaseErrorCodes.RECORD_NOT_FOUND,
      'Requested record was not found.',
      StatusCodes.NOT_FOUND,
      cause
    ),
  foreignKeyConstraint: (cause?: Error) =>
    new ApiError(
      DatabaseErrorCodes.FOREIGN_KEY_CONSTRAINT,
      'Invalid foreign key reference.',
      StatusCodes.BAD_REQUEST,
      cause
    ),
  queryError: (cause?: Error) =>
    new ApiError(
      DatabaseErrorCodes.QUERY_ERROR,
      'Database query error.',
      StatusCodes.INTERNAL_SERVER_ERROR,
      cause,
      undefined,
      false
    ),
  connectionError: (cause?: Error) =>
    new ApiError(
      DatabaseErrorCodes.CONNECTION_ERROR,
      'Database connection error.',
      StatusCodes.SERVICE_UNAVAILABLE,
      cause,
      undefined,
      false
    ),
};

export type PrismaErrorType =
  | Prisma.PrismaClientKnownRequestError
  | Prisma.PrismaClientValidationError
  | Prisma.PrismaClientRustPanicError
  | Prisma.PrismaClientInitializationError
  | Prisma.PrismaClientUnknownRequestError;

export function isPrismaError(err: unknown): err is PrismaErrorType {
  return (
    err instanceof Prisma.PrismaClientKnownRequestError ||
    err instanceof Prisma.PrismaClientValidationError ||
    err instanceof Prisma.PrismaClientRustPanicError ||
    err instanceof Prisma.PrismaClientInitializationError ||
    err instanceof Prisma.PrismaClientUnknownRequestError
  );
}

export function mapPrismaErrorToApiError(error: PrismaErrorType): ApiError {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      return databaseErrors.uniqueConstraint(error);
    }
    if (error.code === 'P2025') {
      return databaseErrors.recordNotFound(error);
    }
    if (error.code === 'P2003') {
      return databaseErrors.foreignKeyConstraint(error);
    }
    if (error.code === 'P2008' || error.code === 'P2009' || error.code === 'P2010') {
      return databaseErrors.queryError(error);
    }
  }

  if (error instanceof Prisma.PrismaClientInitializationError) {
    return databaseErrors.connectionError(error);
  }

  return databaseErrors.queryError(error);
}
