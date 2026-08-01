import { ISyncProvider, SyncOperation, SyncResult } from '../../../shared/interfaces/sync/Sync';

export class FinanceSyncProvider implements ISyncProvider {
  domain = 'Finance';

  async getChanges(since: Date): Promise<SyncOperation[]> {
    // Stub: Query finance transactions where updatedAt > since
    return [];
  }

  async applyChanges(operations: SyncOperation[]): Promise<SyncResult> {
    // Stub: In reality, fetches the current record, calls ConflictResolver, and either saves or yields a ConflictRecord
    return { success: true, applied: operations.length, failed: 0, conflicts: [] };
  }

  async health(): Promise<boolean> { return true; }
}
