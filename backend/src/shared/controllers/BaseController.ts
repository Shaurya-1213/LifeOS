import { Request, Response } from 'express';
import { IBaseModel } from '../models/BaseModel';
import { BaseService } from '../services/BaseService';
import { sendResponse } from '../../utils/response';
import { AuthRequest } from '../../core/auth/auth';
import { ActivityService } from '../../modules/activity/services/ActivityService';

export class BaseController<T extends IBaseModel> {
  constructor(protected readonly service: BaseService<T>) {}

  private extractEntityTitle(data: any, fallbackId: string): string {
    return data?.title || data?.name || data?.brand || data?.firstName || data?.subject || fallbackId;
  }

  private extractEntityType(doc: any): string {
    return (doc?.constructor?.modelName) || doc?.entityType || 'Entity';
  }

  create = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const workspaceId = (req.headers['x-workspace-id'] as string) || (req as any).user?.workspaceId || 'default';
      const data = {
        ...req.body,
        userId,
        workspaceId,
        createdBy: userId,
        updatedBy: userId,
      };

      const doc = await this.service.create(data);
      const entityId = (doc as any)._id?.toString() || (doc as any).id;
      const entityType = this.extractEntityType(doc);
      const title = this.extractEntityTitle(doc, entityId);

      // Automatic Activity Recording
      ActivityService.getInstance().record({
        userId,
        workspaceId,
        entityType,
        entityId,
        action: 'CREATE',
        description: `Created ${entityType}: ${title}`,
        metadata: { entityTitle: title },
      }).catch(() => {});

      return sendResponse({ res, status: 201, message: 'Created successfully', data: doc });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  getAll = async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user?.id;
      const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';

      const filter: any = { ...req.query };

      // Parse and bound pagination parameters
      const rawLimit = req.query.limit ? parseInt(req.query.limit as string, 10) : NaN;
      const rawPage = req.query.page ? parseInt(req.query.page as string, 10) : NaN;
      const rawSkip = req.query.skip ? parseInt(req.query.skip as string, 10) : NaN;

      delete filter.limit;
      delete filter.page;
      delete filter.skip;

      // Enforce safe server-side limit bounds: default 50, maximum 100
      const limit = !isNaN(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 100) : 50;
      const skip = !isNaN(rawSkip) && rawSkip >= 0 ? rawSkip : (!isNaN(rawPage) && rawPage > 0 ? (rawPage - 1) * limit : 0);

      // User scoping: only retrieve entities owned/created by user or unassigned legacy entities
      if (userId) {
        filter.$or = [
          { userId },
          { createdBy: userId },
          { userId: { $exists: false } },
        ];
      }

      // Workspace scoping
      if (workspaceId && workspaceId !== 'default') {
        filter.workspaceId = workspaceId;
      } else if (workspaceId === 'default') {
        // In default personal workspace, return default workspace or legacy records without workspaceId
        filter.workspaceId = { $in: ['default', null, undefined] };
      }

      const docs = await this.service.getAllWithPagination(filter, { limit, skip });
      return sendResponse({ res, message: 'Fetched successfully', data: docs });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  getById = async (req: Request, res: Response) => {
    try {
      const doc = await this.service.getById(req.params.id as string);
      if (!doc) return sendResponse({ res, status: 404, success: false, message: 'Not found' });

      const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
      // Verify workspace boundary
      if (doc.workspaceId && doc.workspaceId !== 'default' && doc.workspaceId !== workspaceId) {
        return sendResponse({
          res,
          status: 403,
          success: false,
          message: 'Access denied: Entity belongs to a different workspace',
        });
      }

      return sendResponse({ res, message: 'Fetched successfully', data: doc });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  update = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const existing = await this.service.getById(req.params.id as string);
      if (!existing) return sendResponse({ res, status: 404, success: false, message: 'Not found' });

      const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
      // Enforce cross-workspace modification rejection
      if (existing.workspaceId && existing.workspaceId !== 'default' && existing.workspaceId !== workspaceId) {
        return sendResponse({
          res,
          status: 403,
          success: false,
          message: 'Forbidden: Cross-workspace modification is rejected',
        });
      }

      const data = { ...req.body, updatedBy: userId };
      const doc = await this.service.update(req.params.id as string, data);

      const entityId = req.params.id as string;
      const entityType = this.extractEntityType(doc || existing);
      const title = this.extractEntityTitle(doc || data || existing, entityId);

      // Automatic Activity Recording
      ActivityService.getInstance().record({
        userId,
        workspaceId,
        entityType,
        entityId,
        action: 'UPDATE',
        description: `Updated ${entityType}: ${title}`,
        metadata: { entityTitle: title },
      }).catch(() => {});

      return sendResponse({ res, message: 'Updated successfully', data: doc });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  delete = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return sendResponse({ res, status: 401, success: false, message: 'Authentication required' });
      }

      const existing = await this.service.getById(req.params.id as string);
      if (!existing) return sendResponse({ res, status: 404, success: false, message: 'Not found' });

      const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
      // Enforce cross-workspace deletion rejection
      if (existing.workspaceId && existing.workspaceId !== 'default' && existing.workspaceId !== workspaceId) {
        return sendResponse({
          res,
          status: 403,
          success: false,
          message: 'Forbidden: Cross-workspace deletion is rejected',
        });
      }

      const doc = await this.service.delete(req.params.id as string, userId);

      const entityId = req.params.id as string;
      const entityType = this.extractEntityType(existing);
      const title = this.extractEntityTitle(existing, entityId);

      // Automatic Activity Recording
      ActivityService.getInstance().record({
        userId,
        workspaceId,
        entityType,
        entityId,
        action: 'DELETE',
        description: `Deleted ${entityType}: ${title}`,
        metadata: { entityTitle: title },
      }).catch(() => {});

      return sendResponse({ res, message: 'Deleted successfully', data: doc });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
