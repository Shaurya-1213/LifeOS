import { Response } from 'express';
import { sendResponse } from '../../../utils/response';
import { sessionManager } from '../../../shared/services/security/SessionManager';
import { UserSessionModel } from '../models/UserSession';
import { AuthRequest } from '../../../core/auth/auth';

export const getSessions = async (req: AuthRequest, res: Response) => {
  try {
    const sessions = await UserSessionModel.find({ 
      userId: req.securityContext.userId, 
      isDeleted: false 
    }).sort({ lastActiveAt: -1 });

    return sendResponse({ res, message: 'Sessions fetched', data: sessions });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const revokeSession = async (req: AuthRequest, res: Response) => {
  try {
    const sessionId = req.params.id as string;
    // ensure user owns session
    const session = await UserSessionModel.findOne({ _id: sessionId, userId: req.securityContext.userId });
    if (!session) {
      return sendResponse({ res, status: 404, success: false, message: 'Session not found' });
    }

    await sessionManager.revokeSession(sessionId);
    return sendResponse({ res, message: 'Session revoked' });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const revokeAllSessions = async (req: AuthRequest, res: Response) => {
  try {
    await sessionManager.revokeAllSessions(req.securityContext.userId);
    return sendResponse({ res, message: 'All sessions revoked' });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};
