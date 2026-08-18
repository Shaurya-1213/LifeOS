import { Request, Response } from 'express';
import { RoleAssignmentModel } from '../security/models/RoleAssignment';
import { WorkspaceModel } from './models/Workspace';
import { RoleModel } from '../security/models/Role';
import { WorkspaceRole, RoleType } from '../../shared/constants/SecurityEnums';
import { sendResponse } from '../../utils/response';

export const getWorkspaces = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
    }

    // Find all workspace assignments for this user
    const assignments = await RoleAssignmentModel.find({ userId }).lean();
    const assignedWorkspaceIds = assignments
      .map((a) => a.workspaceId)
      .filter((w): w is string => !!w);

    // Default Personal workspace is always available for single-user flow
    const workspaces: any[] = [
      { id: 'default', name: 'Personal Workspace', type: 'Personal', isDefault: true, role: WorkspaceRole.OWNER },
    ];

    // Fetch real workspace documents for assigned IDs
    if (assignedWorkspaceIds.length > 0) {
      const realWorkspaces = await WorkspaceModel.find({
        _id: { $in: assignedWorkspaceIds },
      }).lean();

      const wsMap = new Map(realWorkspaces.map((w: any) => [w._id.toString(), w]));

      for (const wsId of assignedWorkspaceIds) {
        if (wsId === 'default' || workspaces.some((w) => w.id === wsId)) continue;

        const wsDoc = wsMap.get(wsId);
        const assignment = assignments.find((a) => a.workspaceId === wsId);

        // Resolve role name from assignment
        let role = WorkspaceRole.MEMBER;
        if (assignment) {
          try {
            const roleDoc = await RoleModel.findById(assignment.roleId).lean();
            if (roleDoc) {
              const roleName = roleDoc.name.toUpperCase();
              if (roleName === 'OWNER' || roleName === WorkspaceRole.OWNER) role = WorkspaceRole.OWNER;
              else if (roleName === 'ADMIN' || roleName === WorkspaceRole.ADMIN) role = WorkspaceRole.ADMIN;
            }
          } catch {
            // Keep default MEMBER role
          }
        }

        workspaces.push({
          id: wsId,
          name: wsDoc ? wsDoc.name : `${wsId.charAt(0).toUpperCase() + wsId.slice(1)} Workspace`,
          type: wsDoc?.type || 'Shared',
          description: wsDoc?.description || '',
          isDefault: false,
          role,
        });
      }
    }

    return sendResponse({ res, message: 'Workspaces fetched successfully', data: workspaces });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const createWorkspace = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
    }

    const { name, description, type } = req.body;

    // Validate name
    const trimmedName = typeof name === 'string' ? name.trim() : '';
    if (!trimmedName || trimmedName.length === 0) {
      return sendResponse({ res, status: 400, success: false, message: 'Workspace name is required' });
    }
    if (trimmedName.length > 100) {
      return sendResponse({ res, status: 400, success: false, message: 'Workspace name must be 100 characters or less' });
    }

    // Create workspace
    const workspace = await WorkspaceModel.create({
      name: trimmedName,
      description: typeof description === 'string' ? description.trim().slice(0, 500) : undefined,
      type: typeof type === 'string' ? type.trim() : 'Shared',
      ownerId: userId,
      createdBy: userId,
      updatedBy: userId,
    });

    // Create Owner role for this workspace
    const ownerRole = await RoleModel.findOneAndUpdate(
      { name: WorkspaceRole.OWNER, workspaceId: workspace._id.toString() } as any,
      {
        $setOnInsert: {
          name: WorkspaceRole.OWNER,
          description: 'Workspace Owner',
          type: RoleType.CUSTOM,
          workspaceId: workspace._id.toString(),
          permissions: ['*'],
        },
      },
      { upsert: true, new: true }
    );

    // Assign creator as Owner
    await RoleAssignmentModel.findOneAndUpdate(
      { userId, roleId: ownerRole._id.toString(), workspaceId: workspace._id.toString() } as any,
      {
        $setOnInsert: {
          userId,
          roleId: ownerRole._id.toString(),
          workspaceId: workspace._id.toString(),
        },
      },
      { upsert: true, new: true }
    );

    return sendResponse({
      res,
      status: 201,
      message: 'Workspace created successfully',
      data: {
        id: workspace._id.toString(),
        name: workspace.name,
        description: workspace.description,
        type: workspace.type,
        role: WorkspaceRole.OWNER,
        isDefault: false,
      },
    });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const updateWorkspace = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    const workspaceId = req.params.id as string;

    if (!userId) {
      return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
    }

    // Verify user is Owner or Admin of this workspace
    const userRole = await resolveWorkspaceRole(userId, workspaceId);
    if (!userRole || userRole === WorkspaceRole.MEMBER) {
      return sendResponse({ res, status: 403, success: false, message: 'Only Owner or Admin can update workspace settings' });
    }

    const updates: any = { updatedBy: userId };
    if (typeof req.body.name === 'string') {
      const trimmedName = req.body.name.trim();
      if (!trimmedName) {
        return sendResponse({ res, status: 400, success: false, message: 'Workspace name cannot be empty' });
      }
      if (trimmedName.length > 100) {
        return sendResponse({ res, status: 400, success: false, message: 'Workspace name must be 100 characters or less' });
      }
      updates.name = trimmedName;
    }
    if (typeof req.body.description === 'string') {
      updates.description = req.body.description.trim().slice(0, 500);
    }

    const workspace = await WorkspaceModel.findByIdAndUpdate(workspaceId, updates, { new: true });
    if (!workspace) {
      return sendResponse({ res, status: 404, success: false, message: 'Workspace not found' });
    }

    return sendResponse({ res, message: 'Workspace updated successfully', data: workspace });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const getWorkspaceMembers = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    const workspaceId = req.params.id as string;

    if (!userId) {
      return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
    }

    // Verify the requesting user belongs to this workspace
    const callerAssignment = await RoleAssignmentModel.findOne({
      userId,
      workspaceId,
      isDeleted: false,
    } as any);

    if (!callerAssignment) {
      return sendResponse({ res, status: 403, success: false, message: 'You are not a member of this workspace' });
    }

    // Get all members for this workspace
    const assignments = await RoleAssignmentModel.find({
      workspaceId,
      isDeleted: false,
    } as any).lean();

    const members = await Promise.all(
      assignments.map(async (assignment) => {
        let roleName = WorkspaceRole.MEMBER;
        try {
          const roleDoc = await RoleModel.findById(assignment.roleId).lean();
          if (roleDoc) {
            const name = roleDoc.name.toUpperCase();
            if (name === 'OWNER') roleName = WorkspaceRole.OWNER;
            else if (name === 'ADMIN') roleName = WorkspaceRole.ADMIN;
          }
        } catch {
          // Keep default
        }

        return {
          userId: assignment.userId,
          role: roleName,
          assignedAt: (assignment as any).createdAt,
        };
      })
    );

    return sendResponse({ res, message: 'Workspace members fetched successfully', data: members });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

// Helper to resolve a user's workspace role
async function resolveWorkspaceRole(userId: string, workspaceId: string): Promise<WorkspaceRole | null> {
  const assignment = await RoleAssignmentModel.findOne({
    userId,
    workspaceId,
    isDeleted: false,
  } as any);

  if (!assignment) return null;

  try {
    const roleDoc = await RoleModel.findById(assignment.roleId).lean();
    if (roleDoc) {
      const name = roleDoc.name.toUpperCase();
      if (name === 'OWNER') return WorkspaceRole.OWNER;
      if (name === 'ADMIN') return WorkspaceRole.ADMIN;
    }
  } catch {
    // fallthrough
  }
  return WorkspaceRole.MEMBER;
}
