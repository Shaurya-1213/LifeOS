import crypto from 'crypto';
import { SecurityAuditEventModel, ISecurityAuditEvent, SecurityAction, SecuritySeverity } from '../models/SecurityAuditEvent';
import { LoggerService } from '../../../core/logging/LoggerService';

export class SecurityAuditService {
  private static instance: SecurityAuditService;
  private logger = LoggerService.getLogger('SecurityAuditService');

  static getInstance(): SecurityAuditService {
    if (!this.instance) {
      this.instance = new SecurityAuditService();
    }
    return this.instance;
  }

  async record(params: {
    action: SecurityAction;
    severity?: SecuritySeverity;
    userId: string;
    workspaceId: string;
    ipAddress?: string;
    userAgent?: string;
    resourceType?: string;
    resourceId?: string;
    details?: Record<string, any>;
    correlationId?: string;
  }): Promise<ISecurityAuditEvent> {
    const eventId = `sec_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const sanitizedDetails = params.details ? LoggerService.redact(params.details) : undefined;

    const event = await SecurityAuditEventModel.create({
      eventId,
      action: params.action,
      severity: params.severity || 'INFO',
      userId: params.userId,
      workspaceId: params.workspaceId,
      ipAddress: params.ipAddress,
      userAgent: params.userAgent,
      resourceType: params.resourceType,
      resourceId: params.resourceId,
      details: sanitizedDetails,
      correlationId: params.correlationId,
      timestamp: new Date()
    });

    this.logger.info('SECURITY_EVENT_RECORDED', `Security event ${params.action} recorded`, {
      userId: params.userId,
      workspaceId: params.workspaceId,
      correlationId: params.correlationId,
      data: { eventId, action: params.action, severity: params.severity }
    });

    return event;
  }

  async getEvents(params: {
    workspaceId: string;
    action?: string;
    severity?: string;
    limit?: number;
  }): Promise<ISecurityAuditEvent[]> {
    const filter: any = { workspaceId: params.workspaceId };
    if (params.action) filter.action = params.action;
    if (params.severity) filter.severity = params.severity;

    return SecurityAuditEventModel.find(filter)
      .sort({ timestamp: -1 })
      .limit(params.limit || 50);
  }
}
