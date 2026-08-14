export interface ISessionProvider {
  createSession(context: SessionContext): Promise<string>;
  getSession(sessionId: string): Promise<unknown>;
  revokeSession(sessionId: string): Promise<void>;
  revokeAllSessions(userId: string): Promise<void>;
}

export interface SessionContext {
  userId: string;
  deviceId?: string;
  deviceName?: string;
  platform?: string;
  appVersion?: string;
  ipAddress?: string;
}
