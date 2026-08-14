export interface SecurityHealth {
  status: 'HEALTHY' | 'WARNING' | 'CRITICAL';
  databaseConnectivity: boolean;
  activeSessions: number;
  activeApiKeys: number;
  recentFailedLogins: number;
  unresolvedAlerts: number;
  timestamp: string;
}

export interface UserSession {
  _id: string;
  userId: string;
  deviceId?: string;
  deviceName?: string;
  platform?: string;
  appVersion?: string;
  ipAddress?: string;
  state: 'ACTIVE' | 'EXPIRED' | 'REVOKED';
  lastActiveAt: string;
  expiresAt: string;
  createdAt: string;
}

export interface ApiKey {
  _id: string;
  name: string;
  type: string;
  prefix: string;
  expiresAt?: string;
  lastUsedAt?: string;
  isRevoked: boolean;
  createdAt: string;
}

export interface AuditLog {
  _id: string;
  action: string;
  severity: string;
  timestamp: string;
  metadata?: any;
}
