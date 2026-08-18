import { Response } from 'express';
import { sendResponse } from '../../../utils/response';
import { auditEngine } from '../../../shared/services/security/AuditEngine';
import { SecurityAuditService } from '../services/SecurityAuditService';
import { AuthRequest } from '../../../core/auth/auth';

export const getAuditLogs = async (req: AuthRequest, res: Response) => {
  try {
    const filter: any = { userId: req.securityContext.userId };
    if (req.securityContext.workspaceId) {
      filter.workspaceId = req.securityContext.workspaceId;
    }
    
    const logs = await auditEngine.getEvents(filter);
    
    return sendResponse({ res, message: 'Audit logs fetched', data: logs });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const getSecurityAuditEvents = async (req: AuthRequest, res: Response) => {
  try {
    const workspaceId = (req.headers['x-workspace-id'] as string) || req.securityContext?.workspaceId || 'default';
    const { action, severity, limit } = req.query;

    const events = await SecurityAuditService.getInstance().getEvents({
      workspaceId,
      action: action as string,
      severity: severity as string,
      limit: limit ? parseInt(limit as string, 10) : 50
    });

    return sendResponse({ res, message: 'Security audit events fetched', data: events });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const recordSecurityAuditEvent = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id || req.securityContext?.userId || 'mock_user_id_12345';
    const workspaceId = (req.headers['x-workspace-id'] as string) || req.securityContext?.workspaceId || 'default';
    const { action, severity, details, resourceType, resourceId } = req.body;

    const event = await SecurityAuditService.getInstance().record({
      action: action || 'CONFIG_CHANGE',
      severity: severity || 'INFO',
      userId,
      workspaceId,
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
      resourceType,
      resourceId,
      details,
      correlationId: (req as any).correlationId
    });

    return sendResponse({ res, status: 201, message: 'Security audit event recorded', data: event });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};
