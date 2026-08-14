import { PermissionModel } from '../../../modules/security/models/Permission';
import { RoleModel } from '../../../modules/security/models/Role';
import { RoleType } from '../../../shared/constants/SecurityEnums';

export class PermissionRegistry {
  private static instance: PermissionRegistry;

  private constructor() {}

  static getInstance(): PermissionRegistry {
    if (!PermissionRegistry.instance) {
      PermissionRegistry.instance = new PermissionRegistry();
    }
    return PermissionRegistry.instance;
  }

  async registerStandardPermissions(): Promise<void> {
    const standardPermissions = [
      { name: 'SECURITY_READ', description: 'Read security logs', resourceType: 'SECURITY', action: 'READ' },
      { name: 'SECURITY_MANAGE', description: 'Manage security settings', resourceType: 'SECURITY', action: 'MANAGE' },
      { name: 'DASHBOARD_READ', description: 'View dashboard', resourceType: 'DASHBOARD', action: 'READ' },
    ];

    const bulkOps = standardPermissions.map(perm => ({
      updateOne: {
        filter: { name: perm.name },
        update: { $set: perm },
        upsert: true
      }
    }));
    if (bulkOps.length > 0) {
      await PermissionModel.bulkWrite(bulkOps);
    }

    // Seed Admin Role
    const adminRole = await RoleModel.findOneAndUpdate(
      { name: 'ADMIN' },
      {
        name: 'ADMIN',
        description: 'Administrator role with full access',
        type: RoleType.SYSTEM,
        permissions: standardPermissions.map(p => p.name)
      },
      { upsert: true, new: true }
    );
  }

  async getAllPermissions(): Promise<any[]> {
    return PermissionModel.find({ isDeleted: false });
  }
}
