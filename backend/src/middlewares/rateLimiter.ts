import rateLimit, { ipKeyGenerator } from 'express-rate-limit';
import { Request, Response } from 'express';
import { ENV } from '../config/env.js';
import { ApiError } from '../core/errors/ApiError.js';
import { aiErrors, authErrors, commonErrors } from '../constants/index.js';

function createRateLimitHandler(errorFactory: () => ApiError) {
  return (req: Request, res: Response) => {
    const requestId = (req as Request & { requestId?: string }).requestId;
    errorFactory().sendResponse(res, requestId);
  };
}

/**
 * Global API rate limiter to protect against volumetric abuse and scraping.
 */
export const globalRateLimiter = rateLimit({
  windowMs: ENV.RATE_LIMIT_WINDOW_MS,
  limit: ENV.RATE_LIMIT_MAX_REQUESTS,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: createRateLimitHandler(() => commonErrors.rateLimitExceeded()),
});

/**
 * Strict limiter for authentication endpoints to mitigate credential stuffing & brute-force attacks.
 */
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 25,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  skipSuccessfulRequests: false,
  handler: createRateLimitHandler(() => authErrors.authRateLimitExceeded()),
});

/**
 * Per-user / per-IP AI interaction limiter to guard LLM quota & compute cost.
 */
export const aiRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 30,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    const user = (req as Request & { user?: { userId?: string } }).user;
    if (user?.userId) return user.userId;
    return ipKeyGenerator(req.ip || '127.0.0.1');
  },
  handler: createRateLimitHandler(() => aiErrors.rateLimitExceeded()),
});
