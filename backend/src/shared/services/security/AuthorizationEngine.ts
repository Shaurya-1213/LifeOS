import { PermissionModel } from '../../../modules/security/models/Permission';
import { RoleModel } from '../../../modules/security/models/Role';
import { RoleAssignmentModel } from '../../../modules/security/models/RoleAssignment';

export class AuthorizationEngine {
  private static instance: AuthorizationEngine;

  private constructor() {}

  static getInstance(): AuthorizationEngine {
    if (!AuthorizationEngine.instance) {
      AuthorizationEngine.instance = new AuthorizationEngine();
    }
    return AuthorizationEngine.instance;
  }

  async authorize(context: { userId: string, workspaceId?: string, resourceType: string, action: string, resourceOwner?: string }): Promise<boolean> {
    const { userId, workspaceId, resourceType, action } = context;

    // Fast path: if the user owns the resource, they can access it (unless a specific policy denies it).
    // Let's assume ownership checks are handled at the controller/repo level for now.

    const roles = await this.getRoles(userId, workspaceId);
    if (roles.includes('ADMIN')) {
      return true; // Admin has all permissions
    }

    const permissions = await this.getPermissions(userId, workspaceId);
    
    // Check if the user has the specific permission
    const hasPermission = permissions.some(p => p.resourceType === resourceType && (p.action === action || p.action === '*'));
    if (hasPermission) return true;

    // Default deny
    return false;
  }

  async getPermissions(userId: string, workspaceId?: string): Promise<any[]> {
    const assignments = await RoleAssignmentModel.find({ userId, $or: [{ workspaceId }, { workspaceId: null }], isDeleted: false });
    const roleIds = assignments.map(a => a.roleId);
    
    const roles = await RoleModel.find({ _id: { $in: roleIds }, isDeleted: false });
    const permissionNames = roles.flatMap(r => r.permissions || []);
    
    const permissions = await PermissionModel.find({ name: { $in: permissionNames }, isDeleted: false });
    return permissions;
  }

  async getRoles(userId: string, workspaceId?: string): Promise<string[]> {
    const assignments = await RoleAssignmentModel.find({ userId, $or: [{ workspaceId }, { workspaceId: null }], isDeleted: false });
    const roleIds = assignments.map(a => a.roleId);
    
    const roles = await RoleModel.find({ _id: { $in: roleIds }, isDeleted: false });
    return roles.map(r => r.name);
  }
}

export const authorizationEngine = AuthorizationEngine.getInstance();
