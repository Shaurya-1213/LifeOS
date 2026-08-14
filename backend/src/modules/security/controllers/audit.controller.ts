import { Response } from 'express';
import { sendResponse } from '../../../utils/response';
import { auditEngine } from '../../../shared/services/security/AuditEngine';
import { AuthRequest } from '../../../core/auth/auth';

export const getAuditLogs = async (req: AuthRequest, res: Response) => {
  try {
    const filter: any = { userId: req.securityContext.userId };
    if (req.securityContext.workspaceId) {
      filter.workspaceId = req.securityContext.workspaceId;
    }
    
    // Allow admins to see all logs in their workspace
    // This assumes authorization middleware already checked if they can perform 'security.read'
    
    const logs = await auditEngine.getEvents(filter);
    
    return sendResponse({ res, message: 'Audit logs fetched', data: logs });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};
