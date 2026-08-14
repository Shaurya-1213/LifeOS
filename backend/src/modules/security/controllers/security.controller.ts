import { Request, Response } from 'express';
import { sendResponse } from '../../../utils/response';
import { securityHealthService } from '../../../shared/services/security/SecurityHealthService';
import { securityPolicyService } from '../../../shared/services/security/SecurityPolicyService';
import { AuthRequest } from '../../../core/auth/auth';

export const getHealth = async (req: AuthRequest, res: Response) => {
  try {
    const workspaceId = req.securityContext?.workspaceId;
    const health = await securityHealthService.getHealthStatus(workspaceId);
    return sendResponse({ res, message: 'Security health fetched', data: health });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const getPolicies = async (req: AuthRequest, res: Response) => {
  try {
    const workspaceId = req.securityContext?.workspaceId;
    const policy = workspaceId 
      ? await securityPolicyService.getWorkspacePolicy(workspaceId)
      : await securityPolicyService.getGlobalPolicy();
    
    return sendResponse({ res, message: 'Security policies fetched', data: policy });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const updatePolicies = async (req: AuthRequest, res: Response) => {
  try {
    const workspaceId = req.securityContext?.workspaceId;
    const policy = workspaceId 
      ? await securityPolicyService.getWorkspacePolicy(workspaceId)
      : await securityPolicyService.getGlobalPolicy();

    if (!policy) {
      return sendResponse({ res, status: 404, success: false, message: 'Policy not found' });
    }

    const updated = await securityPolicyService.update(policy._id as string, req.body);
    return sendResponse({ res, message: 'Security policies updated', data: updated });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};
