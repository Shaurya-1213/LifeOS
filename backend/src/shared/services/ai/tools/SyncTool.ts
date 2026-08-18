import { IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { SyncQueryService } from '../../sync/SyncQueryService';

export class SyncTool implements IAITool {
  name = 'SyncTool';
  description = 'Provides information about the synchronization state, including pending changes, conflicts, and last sync time.';
  parametersSchema = { deviceId: 'string' };
  permissions: 'read' | 'write' | 'none' = 'read';

  async execute(args: any, context?: any): Promise<ToolResult> {
    const start = performance.now();
    const userId = context?.userId || args?.userId;
    
    if (!userId) {
      return {
        toolName: this.name,
        status: 'error',
        executionTime: performance.now() - start,
        confidence: 0,
        data: null,
        errors: ['Authentication context required for SyncTool'],
      };
    }
    
    // AI does not execute sync. It just checks status.
    const { conflictsCount, lastSync } = await SyncQueryService.getSyncStatus(userId);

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
