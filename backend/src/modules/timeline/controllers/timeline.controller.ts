import { Request, Response } from 'express';
import { TimelineEngine } from '../../../shared/services/timeline/TimelineEngine';
import { TimelineCollectionModel } from '../models/TimelineCollection';

export const getTimeline = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }
    
    // Auto-sync cache before returning
    await TimelineEngine.buildTimeline(userId);
    
    const result = await TimelineEngine.queryTimeline(userId, req.query);
    res.status(200).json({ success: true, data: result });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCollections = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const collections = await TimelineCollectionModel.find({ userId });
    res.status(200).json({ success: true, data: collections });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
