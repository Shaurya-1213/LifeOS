import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { IActivity, ActivityModel } from '../models/Activity';

export class ActivityRepository extends BaseRepository<IActivity> {
  constructor() {
    super(ActivityModel);
  }

  async findActivities(
    userId: string,
    workspaceId?: string,
    options: {
      entityType?: string;
      action?: string;
      startDate?: Date;
      endDate?: Date;
      limit?: number;
      skip?: number;
    } = {}
  ): Promise<IActivity[]> {
    const filter: any = {
      $or: [{ userId }, { createdBy: userId }],
    };

    if (workspaceId && workspaceId !== 'default') {
      filter.workspaceId = workspaceId;
    } else if (workspaceId === 'default') {
      filter.workspaceId = { $in: ['default', null, undefined] };
    }

    if (options.entityType && options.entityType !== 'All') {
      filter.entityType = new RegExp(`^${options.entityType}$`, 'i');
    }

    if (options.action && options.action !== 'All') {
      filter.action = options.action.toUpperCase();
    }

    if (options.startDate || options.endDate) {
      filter.createdAt = {};
      if (options.startDate) filter.createdAt.$gte = options.startDate;
      if (options.endDate) filter.createdAt.$lte = options.endDate;
    }

    const limit = Math.max(1, Math.min(options.limit || 50, 100));
    const skip = Math.max(0, options.skip || 0);

    return this.model
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();
  }
}
