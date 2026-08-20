import { Response } from 'express';
import { AuthRequest } from '../../../core/auth/auth';
import { sendResponse } from '../../../utils/response';
import { ActivityService } from '../services/ActivityService';

export class ActivityController {
  constructor(private readonly activityService: ActivityService = ActivityService.getInstance()) {}

  getFeed = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const workspaceId = (req.headers['x-workspace-id'] as string) || req.user?.workspaceId || 'default';
      const { entityType, action, startDate, endDate, limit, skip } = req.query;

      const filters: any = {};
      if (entityType) filters.entityType = entityType as string;
      if (action) filters.action = action as string;
      if (startDate) filters.startDate = new Date(startDate as string);
      if (endDate) filters.endDate = new Date(endDate as string);
      if (limit) filters.limit = parseInt(limit as string, 10);
      if (skip) filters.skip = parseInt(skip as string, 10);

      const activities = await this.activityService.getFeed(userId, workspaceId, filters);
      return sendResponse({
        res,
        message: 'Activity feed fetched successfully',
        data: activities,
      });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  getRecentlyViewed = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const workspaceId = (req.headers['x-workspace-id'] as string) || req.user?.workspaceId || 'default';
      const { limit, skip } = req.query;

      const filters: any = { action: 'VIEW' };
      if (limit) filters.limit = parseInt(limit as string, 10);
      if (skip) filters.skip = parseInt(skip as string, 10);

      const activities = await this.activityService.getFeed(userId, workspaceId, filters);
      return sendResponse({
        res,
        message: 'Recently viewed items fetched successfully',
        data: activities,
      });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  recordView = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const workspaceId = (req.headers['x-workspace-id'] as string) || req.user?.workspaceId || 'default';
      const { entityType, entityId, title, metadata } = req.body;

      if (!entityType || !entityId) {
        return sendResponse({ res, status: 400, success: false, message: 'entityType and entityId are required' });
      }

      const activity = await this.activityService.record({
        userId,
        workspaceId,
        entityType,
        entityId,
        action: 'VIEW',
        description: `Viewed ${entityType}${title ? `: ${title}` : ''}`,
        metadata: {
          entityTitle: title,
          ...(metadata || {}),
        },
      });

      return sendResponse({
        res,
        status: 201,
        message: 'View recorded successfully',
        data: activity,
      });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
