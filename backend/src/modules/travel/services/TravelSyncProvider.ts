import { ISyncProvider, SyncOperation, SyncResult } from '../../../shared/interfaces/sync/Sync';

export class TravelSyncProvider implements ISyncProvider {
  domain = 'Travel';

  async getChanges(since: Date): Promise<SyncOperation[]> {
    return [];
  }

  async applyChanges(operations: SyncOperation[]): Promise<SyncResult> {
    return { success: true, applied: operations.length, failed: 0, conflicts: [] };
  }

  async health(): Promise<boolean> { return true; }
}
