export interface IAuthenticationProvider {
  authenticate(credentials: unknown): Promise<AuthenticatedUser>;
  validateSession(sessionId: string): Promise<boolean>;
  revokeSession(sessionId: string): Promise<void>;
}

export interface AuthenticatedUser {
  id: string;
  workspaceId?: string;
  email: string;
  role: string;
  isActive: boolean;
}
