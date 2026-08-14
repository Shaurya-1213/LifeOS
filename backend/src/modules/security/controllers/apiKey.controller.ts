import { Response } from 'express';
import { sendResponse } from '../../../utils/response';
import { apiKeyManager } from '../../../shared/services/security/ApiKeyManager';
import { ApiKeyModel } from '../models/ApiKey';
import { AuthRequest } from '../../../core/auth/auth';

export const getApiKeys = async (req: AuthRequest, res: Response) => {
  try {
    const keys = await ApiKeyModel.find({ 
      userId: req.securityContext.userId,
      isDeleted: false 
    }).select('-hashedSecret').sort({ createdAt: -1 });

    return sendResponse({ res, message: 'API Keys fetched', data: keys });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const createApiKey = async (req: AuthRequest, res: Response) => {
  try {
    const { name, type, expiresAt, permissions } = req.body;
    
    if (!name || !type) {
      return sendResponse({ res, status: 400, success: false, message: 'Name and type are required' });
    }

    const result = await apiKeyManager.createApiKey({
      name,
      userId: req.securityContext.userId,
      workspaceId: req.securityContext.workspaceId,
      type,
      expiresAt: expiresAt ? new Date(expiresAt) : undefined,
      permissions
    });

    // Provide the key ONLY once
    return sendResponse({ 
      res, 
      status: 201, 
      message: 'API Key created successfully. Please save it now, you will not be able to view it again.', 
      data: { key: result.key } 
    });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const revokeApiKey = async (req: AuthRequest, res: Response) => {
  try {
    const keyId = req.params.id as string;
    // ensure user owns key
    const key = await ApiKeyModel.findOne({ _id: keyId, userId: req.securityContext.userId });
    if (!key) {
      return sendResponse({ res, status: 404, success: false, message: 'API Key not found' });
    }

    await apiKeyManager.revokeApiKey(keyId);
    return sendResponse({ res, message: 'API Key revoked' });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};
