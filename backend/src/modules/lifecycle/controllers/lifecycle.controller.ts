import { Response } from 'express';
import mongoose from 'mongoose';
import { AuthRequest } from '../../../core/auth/auth';
import { sendResponse } from '../../../utils/response';
import { ActivityService } from '../../activity/services/ActivityService';

const KNOWN_MODELS = [
  'Trip', 'Place', 'VisitedPlace', 'BucketPlace',
  'Vehicle', 'ServiceRecord', 'FuelLog',
  'Person', 'Doctor', 'Hospital', 'MedicalRecord',
  'Memory', 'Album', 'Achievement',
  'FoodItem', 'FoodExperience', 'Recipe',
  'MediaItem',
  'Payment', 'ExpenseCategory',
  'Document',
  'Company', 'Project', 'Client', 'BusinessIdea', 'Meeting'
];

export class LifecycleController {
  private getModel(entityType: string): mongoose.Model<any> | null {
    if (!entityType) return null;
    const normalized = entityType.trim();
    // Try exact or case-insensitive match
    if (mongoose.models[normalized]) {
      return mongoose.models[normalized];
    }
    const found = Object.keys(mongoose.models).find(
      (m) => m.toLowerCase() === normalized.toLowerCase()
    );
    return found ? mongoose.models[found] : null;
  }

  archive = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const entityType = req.params.entityType as string;
      const id = req.params.id as string;
      const model = this.getModel(entityType);
      if (!model) {
        return sendResponse({ res, status: 400, success: false, message: `Unknown entity type: ${entityType}` });
      }

      const workspaceId = (req.headers['x-workspace-id'] as string) || req.user?.workspaceId || 'default';

      // Find entity bypassing default isArchived filter
      const entity = await model.findOne({ _id: id, isDeleted: false });
      if (!entity) {
        return sendResponse({ res, status: 404, success: false, message: 'Entity not found' });
      }

      // Verify workspace isolation
      if (entity.workspaceId && entity.workspaceId !== 'default' && entity.workspaceId !== workspaceId) {
        return sendResponse({
          res,
          status: 403,
          success: false,
          message: 'Forbidden: Cannot archive entity from another workspace',
        });
      }

      entity.isArchived = true;
      entity.archivedAt = new Date();
      entity.updatedBy = userId;
      await entity.save();

      const title = entity.title || entity.name || entity.brand || entity.firstName || `${entityType} ${id}`;
      await ActivityService.getInstance().record({
        userId,
        workspaceId,
        entityType,
        entityId: id,
        action: 'ARCHIVE',
        description: `Archived ${entityType}: ${title}`,
        metadata: { entityTitle: title },
      });

      return sendResponse({
        res,
        message: `${entityType} archived successfully`,
        data: entity,
      });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  restore = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const entityType = req.params.entityType as string;
      const id = req.params.id as string;
      const model = this.getModel(entityType);
      if (!model) {
        return sendResponse({ res, status: 400, success: false, message: `Unknown entity type: ${entityType}` });
      }

      const workspaceId = (req.headers['x-workspace-id'] as string) || req.user?.workspaceId || 'default';

      // Find entity directly with Mongoose model to bypass pre-find hooks
      const entity = await (model as any).collection.findOne({ _id: new mongoose.Types.ObjectId(id) });
      if (!entity) {
        return sendResponse({ res, status: 404, success: false, message: 'Entity not found' });
      }

      // Verify workspace isolation
      if (entity.workspaceId && entity.workspaceId !== 'default' && entity.workspaceId !== workspaceId) {
        return sendResponse({
          res,
          status: 403,
          success: false,
          message: 'Forbidden: Cannot restore entity from another workspace',
        });
      }

      await (model as any).collection.updateOne(
        { _id: new mongoose.Types.ObjectId(id) },
        {
          $set: {
            isDeleted: false,
            deletedAt: null,
            isArchived: false,
            archivedAt: null,
            updatedBy: userId,
            updatedAt: new Date(),
          },
        }
      );

      const title = entity.title || entity.name || entity.brand || entity.firstName || `${entityType} ${id}`;
      await ActivityService.getInstance().record({
        userId,
        workspaceId,
        entityType,
        entityId: id,
        action: 'RESTORE',
        description: `Restored ${entityType}: ${title}`,
        metadata: { entityTitle: title },
      });

      return sendResponse({
        res,
        message: `${entityType} restored successfully`,
        data: { _id: id, isDeleted: false, isArchived: false },
      });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  getArchived = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const workspaceId = (req.headers['x-workspace-id'] as string) || req.user?.workspaceId || 'default';
      const results: any[] = [];

      const workspaceFilter: any =
        workspaceId && workspaceId !== 'default'
          ? { workspaceId }
          : { workspaceId: { $in: ['default', null, undefined] } };

      for (const modelName of KNOWN_MODELS) {
        const model = mongoose.models[modelName];
        if (!model) continue;

        try {
          const items = await (model as any).collection
            .find({
              isArchived: true,
              isDeleted: { $ne: true },
              $or: [{ userId }, { createdBy: userId }, { userId: { $exists: false } }],
              ...workspaceFilter,
            })
            .sort({ archivedAt: -1 })
            .limit(20)
            .toArray();

          items.forEach((item: any) => {
            results.push({
              _id: item._id.toString(),
              entityType: modelName,
              title: item.title || item.name || item.brand || item.firstName || `${modelName} item`,
              description: item.description || item.notes || '',
              archivedAt: item.archivedAt || item.updatedAt,
              workspaceId: item.workspaceId || 'default',
            });
          });
        } catch {
          // ignore model errors
        }
      }

      results.sort((a, b) => new Date(b.archivedAt).getTime() - new Date(a.archivedAt).getTime());

      return sendResponse({
        res,
        message: 'Archived entities fetched successfully',
        data: results,
      });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  getRecentlyDeleted = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const workspaceId = (req.headers['x-workspace-id'] as string) || req.user?.workspaceId || 'default';
      const results: any[] = [];
      const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

      const workspaceFilter: any =
        workspaceId && workspaceId !== 'default'
          ? { workspaceId }
          : { workspaceId: { $in: ['default', null, undefined] } };

      for (const modelName of KNOWN_MODELS) {
        const model = mongoose.models[modelName];
        if (!model) continue;

        try {
          const items = await (model as any).collection
            .find({
              isDeleted: true,
              deletedAt: { $gte: thirtyDaysAgo },
              $or: [{ userId }, { createdBy: userId }, { userId: { $exists: false } }],
              ...workspaceFilter,
            })
            .sort({ deletedAt: -1 })
            .limit(20)
            .toArray();

          items.forEach((item: any) => {
            results.push({
              _id: item._id.toString(),
              entityType: modelName,
              title: item.title || item.name || item.brand || item.firstName || `${modelName} item`,
              description: item.description || item.notes || '',
              deletedAt: item.deletedAt || item.updatedAt,
              workspaceId: item.workspaceId || 'default',
            });
          });
        } catch {
          // ignore model errors
        }
      }

      results.sort((a, b) => new Date(b.deletedAt).getTime() - new Date(a.deletedAt).getTime());
      const boundedResults = results.slice(0, 100);

      return sendResponse({
        res,
        message: 'Recently deleted entities fetched successfully',
        data: boundedResults,
      });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  permanentDelete = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const entityType = req.params.entityType as string;
      const id = req.params.id as string;
      const model = this.getModel(entityType);
      if (!model) {
        return sendResponse({ res, status: 400, success: false, message: `Unknown entity type: ${entityType}` });
      }

      const workspaceId = (req.headers['x-workspace-id'] as string) || req.user?.workspaceId || 'default';

      const entity = await (model as any).collection.findOne({ _id: new mongoose.Types.ObjectId(id) });
      if (!entity) {
        return sendResponse({ res, status: 404, success: false, message: 'Entity not found' });
      }

      // Verify workspace isolation
      if (entity.workspaceId && entity.workspaceId !== 'default' && entity.workspaceId !== workspaceId) {
        return sendResponse({
          res,
          status: 403,
          success: false,
          message: 'Forbidden: Cannot permanently delete entity from another workspace',
        });
      }

      await (model as any).collection.deleteOne({ _id: new mongoose.Types.ObjectId(id) });

      const title = entity.title || entity.name || entity.brand || entity.firstName || `${entityType} ${id}`;
      await ActivityService.getInstance().record({
        userId,
        workspaceId,
        entityType,
        entityId: id,
        action: 'DELETE',
        description: `Permanently deleted ${entityType}: ${title}`,
        metadata: { entityTitle: title, permanent: true },
      });

      return sendResponse({
        res,
        message: `${entityType} permanently deleted`,
        data: { _id: id, deletedPermanently: true },
      });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
