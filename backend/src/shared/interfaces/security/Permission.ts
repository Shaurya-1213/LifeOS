export interface IPermissionProvider {
  hasPermission(check: PermissionCheck): Promise<PermissionResult>;
  grantPermission(userId: string, permission: string, workspaceId?: string): Promise<void>;
  revokePermission(userId: string, permission: string, workspaceId?: string): Promise<void>;
}

export interface PermissionCheck {
  userId: string;
  workspaceId?: string;
  permission: string;
}

export interface PermissionResult {
  granted: boolean;
  reason?: string;
}
