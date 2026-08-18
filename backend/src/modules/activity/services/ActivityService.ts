import { BaseService } from '../../../shared/services/BaseService';
import { IActivity, ActivityAction } from '../models/Activity';
import { ActivityRepository } from '../repositories/ActivityRepository';
import { logger } from '../../../utils/logger';

export class ActivityService extends BaseService<IActivity> {
  private static instance: ActivityService;

  constructor(protected readonly activityRepo: ActivityRepository = new ActivityRepository()) {
    super(activityRepo);
  }

  public static getInstance(): ActivityService {
    if (!ActivityService.instance) {
      ActivityService.instance = new ActivityService();
    }
    return ActivityService.instance;
  }

  async record(params: {
    userId: string;
    workspaceId?: string | null;
    entityType: string;
    entityId: string;
    action: ActivityAction;
    description: string;
    metadata?: Record<string, any>;
  }): Promise<IActivity | null> {
    try {
      const workspaceId = params.workspaceId || 'default';
      return await this.activityRepo.create({
        userId: params.userId,
        workspaceId,
        createdBy: params.userId,
        updatedBy: params.userId,
        entityType: params.entityType,
        entityId: params.entityId,
        action: params.action,
        description: params.description,
        metadata: {
          navigation: {
            entityType: params.entityType,
            entityId: params.entityId,
          },
          ...(params.metadata || {}),
        },
      });
    } catch (err: any) {
      logger.error({ err }, `[ActivityService] Failed to record activity for ${params.entityType}:${params.entityId}`);
      return null;
    }
  }

  async getFeed(
    userId: string,
    workspaceId?: string,
    filters: {
      entityType?: string;
      action?: string;
      startDate?: Date;
      endDate?: Date;
      limit?: number;
      skip?: number;
    } = {}
  ): Promise<IActivity[]> {
    return this.activityRepo.findActivities(userId, workspaceId, filters);
  }
}
