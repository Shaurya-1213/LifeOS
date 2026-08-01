import { Request, Response } from 'express';
import { SyncEngine } from '../../../shared/services/sync/SyncEngine';
import { SyncConflictModel } from '../models/SyncConflict';

export const getStatus = async (req: Request, res: Response) => {
  try {
    const activeConflicts = await SyncConflictModel.countDocuments({ userId: 'user123', status: 'Pending' });
    res.status(200).json({ success: true, data: { activeConflicts } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const pullChanges = async (req: Request, res: Response) => {
  try {
    const { deviceId } = req.body;
    const changes = await SyncEngine.pullChanges('user123', deviceId);
    res.status(200).json({ success: true, data: changes });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const pushChanges = async (req: Request, res: Response) => {
  try {
    const { deviceId, operations } = req.body;
    const result = await SyncEngine.pushChanges('user123', deviceId, operations);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getConflicts = async (req: Request, res: Response) => {
  try {
    const conflicts = await SyncConflictModel.find({ userId: 'user123', status: 'Pending' });
    res.status(200).json({ success: true, data: conflicts });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const resolveConflict = async (req: Request, res: Response) => {
  try {
    // Stub implementation
    await SyncConflictModel.updateOne({ conflictId: req.params.id }, { status: 'Resolved' });
    res.status(200).json({ success: true, message: 'Resolved' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
