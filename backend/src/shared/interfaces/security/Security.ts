export interface SecurityPolicy {
  id: string;
  name: string;
  description?: string;
  rules: Record<string, unknown>;
  isActive: boolean;
}

export interface SecurityContext {
  userId: string;
  workspaceId?: string;
  sessionId?: string;
  roles: string[];
  permissions: string[];
  ipAddress?: string;
  deviceId?: string;
}
