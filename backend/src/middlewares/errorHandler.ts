import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { isApiError } from '../core/errors/ApiError.js';
import {
  commonErrors,
  isPrismaError,
  mapPrismaErrorToApiError,
  validationErrors,
} from '../constants/index.js';
import { AuthenticatedRequest } from '../domain/types/index.js';
import { logger } from '../core/logger/logger.js';

export function notFoundHandler(req: Request, _res: Response, next: NextFunction): void {
  next(commonErrors.routeNotFound(req.method, req.originalUrl));
}

export function errorHandler(
  err: unknown,
  req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction
): Response {
  const requestId = req.requestId;
  let apiError = commonErrors.somethingWentWrong(
    err instanceof Error ? err : new Error(String(err))
  );

  if (isApiError(err)) {
    apiError = err;
  } else if (err instanceof ZodError) {
    const details = err.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
      code: issue.code,
    }));
    apiError = validationErrors.validationFailed(details, err);
  } else if (isPrismaError(err)) {
    apiError = mapPrismaErrorToApiError(err);
  } else if (err instanceof SyntaxError && 'body' in err) {
    apiError = commonErrors.invalidJson(err);
  }

  if (apiError.httpStatusCode >= 500) {
    logger.error(apiError.message, {
      requestId,
      code: apiError.code,
      httpStatusCode: apiError.httpStatusCode,
      stack: apiError.stack,
    });
  } else {
    logger.warn(apiError.message, {
      requestId,
      code: apiError.code,
      httpStatusCode: apiError.httpStatusCode,
    });
  }

  return apiError.sendResponse(res, requestId);
}
