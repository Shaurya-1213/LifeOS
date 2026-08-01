import { ISyncProvider, SyncOperation } from '../../../interfaces/sync/Sync';

export class ChangeDetector {
  static async getChangesSince(provider: ISyncProvider, lastSyncedAt: Date): Promise<SyncOperation[]> {
    // Abstract layer. The provider is strictly responsible for mapping DB queries to SyncOperations.
    return await provider.getChanges(lastSyncedAt);
  }
}
