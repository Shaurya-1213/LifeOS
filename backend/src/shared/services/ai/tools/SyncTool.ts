import { IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { SyncLogModel } from '../../../../modules/sync/models/SyncLog';
import { SyncConflictModel } from '../../../../modules/sync/models/SyncConflict';

export class SyncTool implements IAITool {
  name = 'SyncTool';
  description = 'Provides information about the synchronization state, including pending changes, conflicts, and last sync time.';
  parametersSchema = { deviceId: 'string' };
  permissions: 'read' | 'write' | 'none' = 'read';

  async execute(args: any): Promise<ToolResult> {
    const start = performance.now();
    const userId = 'user123';
    
    // AI does not execute sync. It just checks status.
    const conflictsCount = await SyncConflictModel.countDocuments({ userId, status: 'Pending' });
    const lastSync = await SyncLogModel.findOne({ userId, status: 'Completed' }).sort({ completedAt: -1 });

    return {
      toolName: this.name,
      status: 'success',
      executionTime: performance.now() - start,
      confidence: 1.0,
      data: {
        activeConflicts: conflictsCount,
        lastSyncCompletedAt: lastSync?.completedAt || 'Never',
        message: conflictsCount > 0 ? `There are ${conflictsCount} active sync conflicts.` : 'Everything is synced.'
      }
    };
  }
}
