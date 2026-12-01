import { NextFunction, Request, Response } from 'express';
import { ZodType } from 'zod';
import { validationErrors } from '../constants/index.js';
import { ErrorDetail } from '../core/errors/ApiError.js';

export interface RequestSchema {
  body?: ZodType;
  query?: ZodType;
  params?: ZodType;
}

export function validateSchema(schema: RequestSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const errors: ErrorDetail[] = [];

    if (schema.body) {
      const result = schema.body.safeParse(req.body);
      if (!result.success) {
        for (const issue of result.error.issues) {
          errors.push({
            field: issue.path.length ? `body.${issue.path.join('.')}` : 'body',
            message: issue.message,
            code: issue.code,
          });
        }
      } else {
        req.body = result.data;
      }
    }

    if (schema.query) {
      const result = schema.query.safeParse(req.query);
      if (!result.success) {
        for (const issue of result.error.issues) {
          errors.push({
            field: issue.path.length ? `query.${issue.path.join('.')}` : 'query',
            message: issue.message,
            code: issue.code,
          });
        }
      } else {
        req.query = result.data as Request['query'];
      }
    }

    if (schema.params) {
      const result = schema.params.safeParse(req.params);
      if (!result.success) {
        for (const issue of result.error.issues) {
          errors.push({
            field: issue.path.length ? `params.${issue.path.join('.')}` : 'params',
            message: issue.message,
            code: issue.code,
          });
        }
      } else {
        req.params = result.data as Request['params'];
      }
    }

    if (errors.length > 0) {
      return next(validationErrors.validationFailed(errors));
    }

    next();
  };
}
