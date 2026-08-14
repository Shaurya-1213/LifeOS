export interface IAuthorizationProvider {
  authorize(context: AuthorizationContext): Promise<boolean>;
  getPermissions(userId: string, workspaceId?: string): Promise<string[]>;
  getRoles(userId: string, workspaceId?: string): Promise<string[]>;
}

export interface AuthorizationContext {
  userId: string;
  workspaceId?: string;
  resourceType: string;
  action: string;
  resourceId?: string;
  resourceOwner?: string;
}
