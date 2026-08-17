import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth';
import { RoleAssignmentModel } from '../../modules/security/models/RoleAssignment';
import { RoleModel } from '../../modules/security/models/Role';
import { WorkspaceRole } from '../../shared/constants/SecurityEnums';
import { sendResponse } from '../../utils/response';

/**
 * Middleware that verifies the authenticated user belongs to the workspace
 * specified in the x-workspace-id header.
 * 
 * Attaches req.workspaceContext = { workspaceId, role } on success.
 * 
 * This middleware should be used AFTER requireAuth.
 */
export const requireWorkspaceMembership = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.id;
    const workspaceId = req.headers['x-workspace-id'] as string;

    if (!userId) {
      return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
    }

    // Default workspace is always accessible to any authenticated user
    if (!workspaceId || workspaceId === 'default') {
      (req as any).workspaceContext = { workspaceId: 'default', role: WorkspaceRole.OWNER };
      return next();
    }

    // Verify membership
    const assignment = await RoleAssignmentModel.findOne({
      userId,
      workspaceId,
      isDeleted: false,
    } as any);

    if (!assignment) {
      return sendResponse({ res, status: 403, success: false, message: 'You do not have access to this workspace' });
    }

    // Resolve role
    let role: WorkspaceRole = WorkspaceRole.MEMBER;
    try {
      const roleDoc = await RoleModel.findById(assignment.roleId).lean();
      if (roleDoc) {
        const name = roleDoc.name.toUpperCase();
        if (name === 'OWNER') role = WorkspaceRole.OWNER;
        else if (name === 'ADMIN') role = WorkspaceRole.ADMIN;
      }
    } catch {
      // Keep default MEMBER
    }

    (req as any).workspaceContext = { workspaceId, role };
    next();
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: 'Workspace membership verification failed' });
  }
};
