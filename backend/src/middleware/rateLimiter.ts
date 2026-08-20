import { Request, Response, NextFunction } from 'express';
import { ErrorCode } from '../core/errors/ErrorCodes';

interface RateLimitBucket {
  tokens: number;
  lastRefill: number;
}

export interface RateLimitOptions {
  limit: number;
  windowSeconds: number;
  tierName: string;
}

export class RateLimiter {
  private static buckets: Map<string, RateLimitBucket> = new Map();
  private static readonly MAX_BUCKETS = 5000;
  private static disabled = false;

  static setDisabled(disabled: boolean) {
    this.disabled = disabled;
  }

  static create(options: RateLimitOptions) {
    return (req: Request, res: Response, next: NextFunction) => {
      // Allow bypass in test suite or if explicitly disabled
      if (this.disabled || req.headers['x-test-suite'] === 'true' || process.env.DISABLE_RATE_LIMIT === 'true') {
        res.setHeader('X-RateLimit-Limit', options.limit);
        res.setHeader('X-RateLimit-Remaining', options.limit);
        return next();
      }

      const clientKey = (req as any).user?.id || req.ip || 'anonymous';
      const key = `${options.tierName}:${clientKey}`;
      const now = Date.now();
      const windowMs = options.windowSeconds * 1000;

      let bucket = this.buckets.get(key);
      if (!bucket) {
        if (this.buckets.size >= this.MAX_BUCKETS) {
          const firstKey = this.buckets.keys().next().value;
          if (firstKey) this.buckets.delete(firstKey);
        }
        bucket = { tokens: options.limit, lastRefill: now };
        this.buckets.set(key, bucket);
      } else {
        const elapsed = now - bucket.lastRefill;
        if (elapsed > windowMs) {
          bucket.tokens = options.limit;
          bucket.lastRefill = now;
        }
      }

      if (bucket.tokens > 0) {
        bucket.tokens--;
        res.setHeader('X-RateLimit-Limit', options.limit);
        res.setHeader('X-RateLimit-Remaining', bucket.tokens);
        return next();
      }

      const retryAfterSeconds = Math.ceil((bucket.lastRefill + windowMs - now) / 1000);
      res.setHeader('Retry-After', Math.max(1, retryAfterSeconds));
      return res.status(429).json({
        success: false,
        errorCode: ErrorCode.RATE_LIMIT_EXCEEDED,
        message: `Too many requests for ${options.tierName}. Please retry after ${retryAfterSeconds} seconds.`,
        retryAfter: retryAfterSeconds
      });
    };
  }

  static reset() {
    this.buckets.clear();
  }
}

// Preset rate limiters
export const authRateLimiter = RateLimiter.create({ limit: 100, windowSeconds: 60, tierName: 'Auth' });
export const apiRateLimiter = RateLimiter.create({ limit: 1000, windowSeconds: 60, tierName: 'API' });
export const standardRateLimiter = apiRateLimiter;
export const aiRateLimiter = RateLimiter.create({ limit: 200, windowSeconds: 60, tierName: 'AI' });
export const automationRateLimiter = RateLimiter.create({ limit: 600, windowSeconds: 60, tierName: 'Automation' });
export const syncRateLimiter = RateLimiter.create({ limit: 600, windowSeconds: 60, tierName: 'Sync' });
export const adminRateLimiter = RateLimiter.create({ limit: 300, windowSeconds: 60, tierName: 'Admin' });
export const securityRateLimiter = adminRateLimiter;
