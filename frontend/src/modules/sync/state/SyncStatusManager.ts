import { Platform } from 'react-native';
import { SyncQueue, QueuedSyncOperation } from './SyncQueue';
import { useSyncStore } from './SyncStore';
import { SyncEndpoints } from '../api/sync.endpoints';
import { QueryClient } from '@tanstack/react-query';
import { HapticService } from '../../../core/feedback/HapticService';
import { useToastStore } from '../../../shared/components/feedback/FeedbackToast';

export class SyncStatusManager {
  private static queryClientRef: QueryClient | null = null;
  private static isSyncInProgress = false;
  private static deviceId = `device_${Platform.OS}_${Date.now()}`;

  static initialize(queryClient?: QueryClient) {
    if (queryClient) {
      this.queryClientRef = queryClient;
    }

    SyncQueue.initialize().then(() => {
      useSyncStore.getState().updateCounts();
    });

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        useSyncStore.getState().setOnline(true);
        useToastStore.getState().showToast('Internet restored. Syncing changes...', 'info');
        this.syncNow();
      });

      window.addEventListener('offline', () => {
        useSyncStore.getState().setOnline(false);
        HapticService.warning();
        useToastStore.getState().showToast('Offline Mode active. Mutations will be queued locally.', 'warning');
      });
    }

    // Initial check
    const initialOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
    useSyncStore.getState().setOnline(initialOnline);
    if (initialOnline) {
      this.syncNow();
    }
  }

  static checkConnectivity(): boolean {
    return useSyncStore.getState().isOnline;
  }

  static async syncNow(queryClient?: QueryClient): Promise<boolean> {
    if (queryClient) {
      this.queryClientRef = queryClient;
    }

    if (this.isSyncInProgress) {
      return false;
    }

    const isOnline = useSyncStore.getState().isOnline;
    if (!isOnline) {
      HapticService.warning();
      useToastStore.getState().showToast('Cannot sync while offline', 'warning');
      return false;
    }

    this.isSyncInProgress = true;
    useSyncStore.getState().setSyncing(true);

    try {
      await SyncQueue.initialize();
      const pending = SyncQueue.getPending();

      // 1. Push Phase
      if (pending.length > 0) {
        const operationsPayload = pending.map((op: QueuedSyncOperation) => ({
          operationId: op.operationId,
          entityType: op.entityType,
          entityId: op.entityId,
          operationType: op.operationType,
          payload: op.payload,
          timestamp: new Date(op.createdAt),
          entityVersion: 1,
          changeId: op.operationId,
          updatedBy: op.userId || 'current_user',
          syncVersion: '1.0',
        }));

        try {
          const pushResult = await SyncEndpoints.pushChanges(this.deviceId, operationsPayload);
          
          if (pushResult?.success) {
            // Remove applied operations
            for (const op of pending) {
              await SyncQueue.remove(op.operationId);
            }
          }

          if (pushResult?.conflicts?.length > 0) {
            useSyncStore.getState().setConflictCount(pushResult.conflicts.length);
            HapticService.conflict();
            useToastStore.getState().showToast(`${pushResult.conflicts.length} sync conflict(s) detected`, 'warning');
          }
        } catch (pushErr: any) {
          for (const op of pending) {
            await SyncQueue.updateStatus(op.operationId, 'Failed', pushErr?.message || 'Network push failed');
          }
        }
      }

      // 2. Pull Phase
      try {
        await SyncEndpoints.pullChanges(this.deviceId);
      } catch {
        // Pull can be soft-skipped on transient network errors
      }

      // 3. Status & Conflict refresh
      try {
        const status = await SyncEndpoints.getStatus();
        if (status?.activeConflicts !== undefined) {
          useSyncStore.getState().setConflictCount(status.activeConflicts);
          if (status.activeConflicts > 0) {
            HapticService.conflict();
          }
        }
      } catch {
        // Soft catch
      }

      // 4. Invalidate React Query server state
      if (this.queryClientRef) {
        this.queryClientRef.invalidateQueries({ queryKey: ['dashboard'] });
        this.queryClientRef.invalidateQueries({ queryKey: ['timeline'] });
        this.queryClientRef.invalidateQueries({ queryKey: ['sync'] });
        this.queryClientRef.invalidateQueries({ queryKey: ['travel'] });
        this.queryClientRef.invalidateQueries({ queryKey: ['vehicle'] });
        this.queryClientRef.invalidateQueries({ queryKey: ['personal'] });
        this.queryClientRef.invalidateQueries({ queryKey: ['memories'] });
        this.queryClientRef.invalidateQueries({ queryKey: ['finance'] });
        this.queryClientRef.invalidateQueries({ queryKey: ['food'] });
        this.queryClientRef.invalidateQueries({ queryKey: ['entertainment'] });
        this.queryClientRef.invalidateQueries({ queryKey: ['documents'] });
        this.queryClientRef.invalidateQueries({ queryKey: ['business'] });
      }

      useSyncStore.getState().setLastSync(new Date().toISOString(), null);
      useSyncStore.getState().updateCounts();
      HapticService.syncComplete();
      return true;
    } catch (err: any) {
      useSyncStore.getState().setLastSync(new Date().toISOString(), err?.message || 'Sync failed');
      useSyncStore.getState().updateCounts();
      HapticService.error();
      return false;
    } finally {
      this.isSyncInProgress = false;
      useSyncStore.getState().setSyncing(false);
    }
  }
}
