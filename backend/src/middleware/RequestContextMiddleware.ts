import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import { requestContextStore } from '../core/logging/LoggerService';

export const requestContextMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const requestId = (req.headers['x-request-id'] as string) || `req_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
  const correlationId = (req.headers['x-correlation-id'] as string) || `corr_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
  const causationId = req.headers['x-causation-id'] as string | undefined;
  const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
  const userId = (req as any).user?.id;

  // Propagate headers back to response
  res.setHeader('x-request-id', requestId);
  res.setHeader('x-correlation-id', correlationId);

  // Attach to req for direct controller access
  (req as any).requestId = requestId;
  (req as any).correlationId = correlationId;
  (req as any).causationId = causationId;

  requestContextStore.run(
    {
      requestId,
      correlationId,
      causationId,
      workspaceId,
      userId
    },
    () => {
      next();
    }
  );
};
