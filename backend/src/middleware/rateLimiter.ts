import { Request, Response, NextFunction } from 'express';
import { sendResponse } from '../utils/response';

interface RateLimitInfo {
  count: number;
  resetAt: number;
}

export class InMemoryRateLimiter {
  private store: Map<string, RateLimitInfo> = new Map();

  constructor(
    private readonly windowMs: number,
    private readonly maxRequests: number
  ) {
    // Periodically clean up expired entries to prevent memory leaks
    setInterval(() => this.cleanup(), 60000); // Run every minute
  }

  middleware = (req: Request, res: Response, next: NextFunction) => {
    const key = req.ip || req.connection.remoteAddress || 'unknown';
    const now = Date.now();

    let info = this.store.get(key);

    if (!info || now > info.resetAt) {
      info = { count: 0, resetAt: now + this.windowMs };
      this.store.set(key, info);
    }

    info.count++;

    // Set rate limit headers
    res.setHeader('X-RateLimit-Limit', this.maxRequests);
    res.setHeader('X-RateLimit-Remaining', Math.max(0, this.maxRequests - info.count));
    res.setHeader('X-RateLimit-Reset', Math.ceil(info.resetAt / 1000));

    if (info.count > this.maxRequests) {
      return sendResponse({
        res,
        status: 429,
        success: false,
        message: 'Too many requests, please try again later.'
      });
    }

    next();
  };

  private cleanup() {
    const now = Date.now();
    for (const [key, info] of this.store.entries()) {
      if (now > info.resetAt) {
        this.store.delete(key);
      }
    }
  }
}

// Configurable Rate Limiters per category
// In production, these should ideally use Redis for distributed instances.
const getEnvNumber = (key: string, defaultVal: number) => {
  return process.env[key] ? parseInt(process.env[key]!, 10) : defaultVal;
};

// Defaults: 15 minutes window
const DEFAULT_WINDOW_MS = 15 * 60 * 1000;

export const standardRateLimiter = new InMemoryRateLimiter(
  getEnvNumber('RATE_LIMIT_STANDARD_WINDOW_MS', DEFAULT_WINDOW_MS),
  getEnvNumber('RATE_LIMIT_STANDARD_MAX', process.env.NODE_ENV === 'production' ? 100 : 5000)
).middleware;

export const authRateLimiter = new InMemoryRateLimiter(
  getEnvNumber('RATE_LIMIT_AUTH_WINDOW_MS', DEFAULT_WINDOW_MS),
  getEnvNumber('RATE_LIMIT_AUTH_MAX', 10)
).middleware;

export const aiRateLimiter = new InMemoryRateLimiter(
  getEnvNumber('RATE_LIMIT_AI_WINDOW_MS', DEFAULT_WINDOW_MS),
  getEnvNumber('RATE_LIMIT_AI_MAX', 20)
).middleware;

export const searchRateLimiter = new InMemoryRateLimiter(
  getEnvNumber('RATE_LIMIT_SEARCH_WINDOW_MS', DEFAULT_WINDOW_MS),
  getEnvNumber('RATE_LIMIT_SEARCH_MAX', 60)
).middleware;

export const securityRateLimiter = new InMemoryRateLimiter(
  getEnvNumber('RATE_LIMIT_SECURITY_WINDOW_MS', DEFAULT_WINDOW_MS),
  getEnvNumber('RATE_LIMIT_SECURITY_MAX', 30)
).middleware;
