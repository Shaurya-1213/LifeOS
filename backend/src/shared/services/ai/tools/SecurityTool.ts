import { IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { securityHealthService } from '../../security/SecurityHealthService';
import { auditEngine } from '../../security/AuditEngine';

export class SecurityTool implements IAITool {
  name = 'SecurityTool';
  description = 'Checks security health and audit logs';
  parametersSchema = {};
  permissions: 'read' = 'read';
  schema = {
    type: 'object',
    properties: {
      action: {
        type: 'string',
        enum: ['GET_HEALTH', 'GET_ALERTS', 'GET_SESSIONS_COUNT'],
        description: 'The security action to perform'
      }
    },
    required: ['action']
  };

  async execute(params: any, context?: any): Promise<ToolResult> {
    const { action } = params;
    const workspaceId = context?.workspaceId;
    const start = Date.now();

    switch (action) {
      case 'GET_HEALTH': {
        const data = await securityHealthService.getHealthStatus(workspaceId);
        return { toolName: this.name, status: 'success', executionTime: Date.now() - start, confidence: 1.0, data };
      }
      
      case 'GET_ALERTS': {
        // Retrieve only non-sensitive critical alerts
        const filter: any = { severity: 'CRITICAL' };
        if (workspaceId) filter.workspaceId = workspaceId;
        
        const logs = await auditEngine.getEvents(filter);
        const data = logs.map(log => ({
          action: log.action,
          timestamp: log.timestamp,
          severity: log.severity
        }));
        return { toolName: this.name, status: 'success', executionTime: Date.now() - start, confidence: 1.0, data };
      }
        
      case 'GET_SESSIONS_COUNT': {
        const health = await securityHealthService.getHealthStatus(workspaceId);
        return { toolName: this.name, status: 'success', executionTime: Date.now() - start, confidence: 1.0, data: { activeSessions: health.activeSessions } };
      }
        
      default:
        throw new Error('Invalid SecurityTool action. Only GET_HEALTH, GET_ALERTS, GET_SESSIONS_COUNT are allowed.');
    }
  }
}
