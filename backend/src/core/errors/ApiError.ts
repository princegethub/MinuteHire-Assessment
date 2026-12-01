import { Response } from 'express';

export interface ErrorDetail {
  field?: string;
  message: string;
  code?: string;
}

export class ApiError extends Error {
  public readonly isOperational: boolean;

  constructor(
    public readonly code: number,
    message: string,
    public readonly httpStatusCode: number,
    public readonly cause?: Error,
    public readonly data?: unknown,
    isOperational = true
  ) {
    super(message);
    this.name = 'ApiError';
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    if (cause?.stack) {
      this.stack = `${this.stack}\n--- Caused By ---\n${cause.stack}`;
    }
  }

  public sendResponse(res: Response, requestId?: string): Response {
    const isDev = process.env.NODE_ENV === 'development';

    return res.status(this.httpStatusCode).json({
      success: false,
      code: this.code,
      statusCode: this.httpStatusCode,
      message: this.message,
      ...(this.data !== undefined && { errors: this.data }),
      ...(requestId ? { requestId } : {}),
      ...(isDev && !this.isOperational ? { stack: this.stack } : {}),
    });
  }
}

export const isApiError = (error: unknown): error is ApiError => {
  return error instanceof ApiError;
};
