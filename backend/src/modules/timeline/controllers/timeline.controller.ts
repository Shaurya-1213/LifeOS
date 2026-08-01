import { Request, Response } from 'express';
import { TimelineEngine } from '../../../shared/services/timeline/TimelineEngine';
import { TimelineCollectionModel } from '../models/TimelineCollection';

export const getTimeline = async (req: Request, res: Response) => {
  try {
    const userId = 'user123';
    
    // Auto-sync cache before returning (in a real system, you might trigger this async)
    await TimelineEngine.buildTimeline(userId);
    
    const result = await TimelineEngine.queryTimeline(userId, req.query);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCollections = async (req: Request, res: Response) => {
  try {
    const collections = await TimelineCollectionModel.find({ userId: 'user123' });
    res.status(200).json({ success: true, data: collections });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
