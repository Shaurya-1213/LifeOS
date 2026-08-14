import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { jwtConfig } from '../../config';
import { sendResponse } from '../../utils/response';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const generateTokens = (userId: string) => {
  const accessToken = jwt.sign({ id: userId }, jwtConfig.secret, {
    expiresIn: jwtConfig.expiresIn as jwt.SignOptions['expiresIn'],
  });

  const refreshToken = jwt.sign({ id: userId }, jwtConfig.refreshSecret, {
    expiresIn: jwtConfig.refreshExpiresIn as jwt.SignOptions['expiresIn'],
  });

  return { accessToken, refreshToken };
};

export interface AuthRequest extends Request {
  user?: { id: string; workspaceId?: string };
  securityContext?: any;
}

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return sendResponse({
      res,
      status: 401,
      success: false,
      message: 'Not authorized, no token provided',
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, jwtConfig.secret) as { id: string; workspaceId?: string };
    req.user = decoded;
    next();
  } catch (error) {
    return sendResponse({
      res,
      status: 401,
      success: false,
      message: 'Not authorized, token failed',
    });
  }
};

// Import session and authorization logic at the end to avoid circular deps
import { sessionManager } from '../../shared/services/security/SessionManager';
import { authorizationEngine } from '../../shared/services/security/AuthorizationEngine';

export const requireAuthorization = (resourceType: string, action: string) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    // 1. First ensure user is authenticated
    requireAuth(req, res, async () => {
      try {
        const userId = req.user!.id;
        const workspaceId = req.user!.workspaceId || req.headers['x-workspace-id'] as string | undefined;
        const sessionId = req.headers['x-session-id'] as string;

        // 2. Validate Session if provided
        if (sessionId) {
          const session = await sessionManager.getSession(sessionId);
          if (!session || session.state !== 'ACTIVE') {
            return sendResponse({
              res,
              status: 401,
              success: false,
              message: 'Session is invalid or expired',
            });
          }
          await sessionManager.refreshSessionActivity(sessionId);
        }

        // 3. Build Security Context & Authorize
        const isAuthorized = await authorizationEngine.authorize({
          userId,
          workspaceId,
          resourceType,
          action,
          resourceOwner: undefined // Could be fetched via a resource loader if needed
        });

        if (!isAuthorized) {
          return sendResponse({
            res,
            status: 403,
            success: false,
            message: 'Forbidden: Insufficient permissions',
          });
        }

        // Attach context for controllers
        req.securityContext = { userId, workspaceId, sessionId };
        
        next();
      } catch (error) {
        return sendResponse({
          res,
          status: 500,
          success: false,
          message: 'Authorization evaluation failed',
        });
      }
    });
  };
};
