import { SyncLogModel } from '../../../modules/sync/models/SyncLog';
import { SyncConflictModel } from '../../../modules/sync/models/SyncConflict';

export class SyncQueryService {
  static async getSyncStatus(userId: string) {
    const conflictsCount = await SyncConflictModel.countDocuments({
      userId,
      status: { $in: ['PENDING', 'USER_REVIEW', 'Pending'] as any }
    });
    const lastSync = await SyncLogModel.findOne({ userId, status: 'Completed' }).sort({ completedAt: -1 });
    return { conflictsCount, lastSync };
  }
}
