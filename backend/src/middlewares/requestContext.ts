import crypto from 'crypto';
import { NextFunction, Response } from 'express';
import { AuthenticatedRequest } from '../domain/types/index.js';
import { logger } from '../core/logger/logger.js';

export function requestContext(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const incomingId = req.headers['x-request-id'];
  const requestId =
    typeof incomingId === 'string' && incomingId.trim().length > 0
      ? incomingId.trim()
      : crypto.randomUUID();

  req.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);

  const startedAt = Date.now();

  res.on('finish', () => {
    const durationMs = Date.now() - startedAt;
    logger.info(`${req.method} ${req.originalUrl} -> ${res.statusCode}`, {
      requestId,
      durationMs,
      ip: req.ip,
      ...(req.user ? { userId: req.user.userId, role: req.user.role } : {}),
    });
  });

  next();
}
