import { Response } from 'express';
import { AuthRequest } from '../../../core/auth/auth';
import { sendResponse } from '../../../utils/response';
import { FavoriteModel } from '../models/Favorite';

export class FavoriteController {
  getFavorites = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const workspaceId = (req.headers['x-workspace-id'] as string) || req.user?.workspaceId || 'default';
      const { entityType } = req.query;

      const filter: any = {
        $or: [{ userId }, { createdBy: userId }],
        isDeleted: false,
      };

      if (workspaceId && workspaceId !== 'default') {
        filter.workspaceId = workspaceId;
      } else if (workspaceId === 'default') {
        filter.workspaceId = { $in: ['default', null, undefined] };
      }

      const rawLimit = req.query.limit ? parseInt(req.query.limit as string, 10) : 50;
      const limit = Math.max(1, Math.min(rawLimit, 100));
      const skip = req.query.skip ? Math.max(0, parseInt(req.query.skip as string, 10)) : 0;

      const favorites = await FavoriteModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean();
      return sendResponse({
        res,
        message: 'Favorites fetched successfully',
        data: favorites,
      });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  toggleFavorite = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const workspaceId = (req.headers['x-workspace-id'] as string) || req.user?.workspaceId || 'default';
      const { entityType, entityId, title, subtitle, metadata } = req.body;

      if (!entityType || !entityId) {
        return sendResponse({ res, status: 400, success: false, message: 'entityType and entityId are required' });
      }

      const existing = await FavoriteModel.findOne({
        userId,
        workspaceId,
        entityType,
        entityId,
        isDeleted: false,
      });

      if (existing) {
        // Toggle OFF -> Delete
        await FavoriteModel.deleteOne({ _id: existing._id });
        return sendResponse({
          res,
          message: 'Removed from favorites',
          data: { isFavorite: false, entityType, entityId },
        });
      } else {
        // Toggle ON -> Create
        const fav = await FavoriteModel.create({
          userId,
          workspaceId,
          createdBy: userId,
          updatedBy: userId,
          entityType,
          entityId,
          title: title || `${entityType} item`,
          subtitle,
          metadata: {
            navigation: {
              entityType,
              entityId,
            },
            ...(metadata || {}),
          },
        });

        return sendResponse({
          res,
          status: 201,
          message: 'Added to favorites',
          data: { isFavorite: true, favorite: fav },
        });
      }
    } catch (error: any) {
      if (error?.code === 11000 || error?.message?.includes('duplicate key') || error?.message?.includes('E11000')) {
        return sendResponse({
          res,
          status: 200,
          message: 'Added to favorites',
          data: { isFavorite: true },
        });
      }
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  removeFavorite = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const workspaceId = (req.headers['x-workspace-id'] as string) || req.user?.workspaceId || 'default';
      const { id } = req.params;

      const fav = await FavoriteModel.findById(id);
      if (!fav) {
        return sendResponse({ res, status: 404, success: false, message: 'Favorite not found' });
      }

      if (fav.workspaceId && fav.workspaceId !== 'default' && fav.workspaceId !== workspaceId) {
        return sendResponse({
          res,
          status: 403,
          success: false,
          message: 'Forbidden: Cannot remove favorite belonging to another workspace',
        });
      }

      await FavoriteModel.deleteOne({ _id: id });
      return sendResponse({
        res,
        message: 'Favorite removed successfully',
        data: { _id: id, isFavorite: false },
      });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
