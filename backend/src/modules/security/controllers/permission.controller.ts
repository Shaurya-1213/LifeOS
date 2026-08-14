import { Response } from 'express';
import { sendResponse } from '../../../utils/response';
import { authorizationEngine } from '../../../shared/services/security/AuthorizationEngine';
import { PermissionRegistry } from '../../../shared/services/security/PermissionRegistry';
import { AuthRequest } from '../../../core/auth/auth';

export const getMyPermissions = async (req: AuthRequest, res: Response) => {
  try {
    const permissions = await authorizationEngine.getPermissions(req.securityContext.userId, req.securityContext.workspaceId);
    return sendResponse({ res, message: 'Permissions fetched', data: permissions });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const getMyRoles = async (req: AuthRequest, res: Response) => {
  try {
    const roles = await authorizationEngine.getRoles(req.securityContext.userId, req.securityContext.workspaceId);
    return sendResponse({ res, message: 'Roles fetched', data: roles });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const getAllSystemPermissions = async (req: AuthRequest, res: Response) => {
  try {
    const registry = PermissionRegistry.getInstance();
    const permissions = await registry.getAllPermissions();
    return sendResponse({ res, message: 'System permissions fetched', data: permissions });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};
