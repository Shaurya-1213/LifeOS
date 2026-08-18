import { Request, Response } from 'express';
import { SyncEngine } from '../../../shared/services/sync/SyncEngine';
import { SyncConflictModel } from '../models/SyncConflict';

export const getStatus = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';

    const filter: any = { userId, status: 'Pending' };
    if (workspaceId !== 'default') {
      filter.workspaceId = workspaceId;
    }

    const activeConflicts = await SyncConflictModel.countDocuments(filter);
    res.status(200).json({ success: true, data: { activeConflicts, workspaceId } });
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

    const filter: any = { userId, status: 'Pending' };
    if (workspaceId !== 'default') {
      filter.workspaceId = workspaceId;
    }

    const conflicts = await SyncConflictModel.find(filter);
    res.status(200).json({ success: true, data: conflicts });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const resolveConflict = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    await SyncConflictModel.updateOne(
      { conflictId: req.params.id, userId },
      { status: 'Resolved' }
    );
    res.status(200).json({ success: true, message: 'Resolved' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
