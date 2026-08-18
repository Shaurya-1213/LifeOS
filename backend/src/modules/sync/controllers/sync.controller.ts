import { Request, Response } from 'express';
import { SyncEngine } from '../../../shared/services/sync/SyncEngine';
import { SyncConflictModel } from '../models/SyncConflict';
import { SyncConflictService } from '../services/SyncConflictService';

export const getStatus = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';

    const filter: any = { userId, status: { $in: ['PENDING', 'USER_REVIEW', 'Pending'] } };
    if (workspaceId !== 'default') {
      filter.workspaceId = workspaceId;
    }

    const activeConflicts = await SyncConflictModel.countDocuments(filter);
    res.status(200).json({
      success: true,
      data: {
        status: 'OPERATIONAL',
        activeConflicts,
        workspaceId,
        serverTime: new Date().toISOString()
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const pullChanges = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const { deviceId } = req.body;
    const changes = await SyncEngine.pullChanges(userId, deviceId);
    res.status(200).json({ success: true, data: changes });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const pushChanges = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const { deviceId, operations } = req.body;
    const result = await SyncEngine.pushChanges(userId, deviceId, operations);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getConflicts = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const conflicts = await SyncConflictService.getInstance().getPendingConflicts(workspaceId);
    res.status(200).json({ success: true, data: conflicts });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const detectConflict = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'mock_user_id_12345';
    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const { entityType, entityId, serverData, clientData, serverVersion, clientVersion } = req.body;

    const conflict = await SyncConflictService.getInstance().detectConflict({
      workspaceId,
      userId,
      entityType: entityType || 'Entity',
      entityId: entityId || `item_${Date.now()}`,
      serverData: serverData || {},
      clientData: clientData || {},
      serverVersion: serverVersion || 2,
      clientVersion: clientVersion || 2
    });

    res.status(201).json({ success: true, data: conflict });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const resolveConflict = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'user';
    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const conflictId = req.params.id as string;
    const { strategy, customData } = req.body;

    const resolved = await SyncConflictService.getInstance().resolveConflict({
      conflictId,
      workspaceId,
      resolutionStrategy: strategy || 'SERVER_WINS',
      customData,
      resolvedBy: userId
    });

    res.status(200).json({ success: true, data: resolved, message: 'Conflict resolved successfully' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const discardConflict = async (req: Request, res: Response) => {
  try {
    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const conflictId = req.params.id as string;

    const discarded = await SyncConflictService.getInstance().discardConflict(conflictId, workspaceId);
    res.status(200).json({ success: true, data: discarded, message: 'Conflict discarded' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
