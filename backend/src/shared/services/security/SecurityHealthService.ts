import mongoose from 'mongoose';
import { UserSessionModel } from '../../../modules/security/models/UserSession';
import { ApiKeyModel } from '../../../modules/security/models/ApiKey';
import { AuditLogModel } from '../../../modules/security/models/AuditLog';
import { SessionState, AuditSeverity } from '../../constants/SecurityEnums';

export class SecurityHealthService {
  private static instance: SecurityHealthService;

  private constructor() {}

  static getInstance(): SecurityHealthService {
    if (!SecurityHealthService.instance) {
      SecurityHealthService.instance = new SecurityHealthService();
    }
    return SecurityHealthService.instance;
  }

  async getHealthStatus(workspaceId?: string) {
    const dbState = mongoose.connection.readyState;
    const dbConnected = dbState === 1;

    const query: any = { isDeleted: false };
    if (workspaceId) {
      query.workspaceId = workspaceId;
    }

    const [
      activeSessions,
      activeApiKeys,
      recentFailedLogins,
      unresolvedAlerts
    ] = await Promise.all([
      UserSessionModel.countDocuments({ ...query, state: SessionState.ACTIVE }),
      ApiKeyModel.countDocuments({ ...query, isRevoked: false }),
      AuditLogModel.countDocuments({ 
        ...query, 
        action: 'LOGIN_FAILED', 
        timestamp: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } 
      }),
      AuditLogModel.countDocuments({
        ...query,
        severity: AuditSeverity.CRITICAL,
        timestamp: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
      })
    ]);

    const status = (dbConnected && recentFailedLogins < 50 && unresolvedAlerts === 0) ? 'HEALTHY' : 'WARNING';

    return {
      status,
      databaseConnectivity: dbConnected,
      activeSessions,
      activeApiKeys,
      recentFailedLogins,
      unresolvedAlerts,
      timestamp: new Date()
    };
  }
}

export const securityHealthService = SecurityHealthService.getInstance();
