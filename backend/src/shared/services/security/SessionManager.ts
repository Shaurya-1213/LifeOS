import { ISessionProvider, SessionContext } from '../../interfaces/security/Session';
import { UserSessionModel } from '../../../modules/security/models/UserSession';
import { SessionState } from '../../constants/SecurityEnums';
import { PolicyEvaluator } from './PolicyEvaluator';

export class SessionManager implements ISessionProvider {
  private static instance: SessionManager;
  private policyEvaluator: PolicyEvaluator;

  private constructor() {
    this.policyEvaluator = PolicyEvaluator.getInstance();
  }

  static getInstance(): SessionManager {
    if (!SessionManager.instance) {
      SessionManager.instance = new SessionManager();
    }
    return SessionManager.instance;
  }

  async createSession(context: SessionContext): Promise<string> {
    // 1. Get policy for max sessions and duration
    const policy = await this.policyEvaluator.getPolicyRules();
    const maxSessions = policy?.maxActiveSessions || 5;
    const durationHours = policy?.sessionDurationHours || 24;

    // 2. Check active sessions limit
    const activeSessions = await UserSessionModel.countDocuments({
      userId: context.userId,
      state: SessionState.ACTIVE,
      isDeleted: false
    });

    if (activeSessions >= maxSessions) {
      // Revoke oldest session
      const oldestSession = await UserSessionModel.findOne({
        userId: context.userId,
        state: SessionState.ACTIVE,
        isDeleted: false
      }).sort({ lastActiveAt: 1 });

      if (oldestSession) {
        await this.revokeSession(oldestSession._id.toString());
      }
    }

    // 3. Create new session
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + durationHours);

    const session = await UserSessionModel.create({
      userId: context.userId,
      deviceId: context.deviceId,
      deviceName: context.deviceName,
      platform: context.platform,
      appVersion: context.appVersion,
      ipAddress: context.ipAddress,
      state: SessionState.ACTIVE,
      lastActiveAt: new Date(),
      expiresAt
    });

    return session._id.toString();
  }

  async getSession(sessionId: string) {
    const session = await UserSessionModel.findById(sessionId);
    if (!session || session.isDeleted) return null;
    
    // Check if expired
    if (session.state === SessionState.ACTIVE && new Date() > session.expiresAt) {
      session.state = SessionState.EXPIRED;
      await session.save();
      return session;
    }

    return session;
  }

  async revokeSession(sessionId: string): Promise<void> {
    await UserSessionModel.findByIdAndUpdate(sessionId, {
      state: SessionState.REVOKED
    });
  }

  async revokeAllSessions(userId: string): Promise<void> {
    await UserSessionModel.updateMany(
      { userId, state: SessionState.ACTIVE },
      { state: SessionState.REVOKED }
    );
  }

  async refreshSessionActivity(sessionId: string): Promise<void> {
    await UserSessionModel.findByIdAndUpdate(sessionId, {
      lastActiveAt: new Date()
    });
  }
}

export const sessionManager = SessionManager.getInstance();
