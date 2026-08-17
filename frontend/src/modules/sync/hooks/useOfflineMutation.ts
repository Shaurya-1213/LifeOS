import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useSyncStore } from '../state/SyncStore';
import { SyncQueue } from '../state/SyncQueue';
import { SyncStatusManager } from '../state/SyncStatusManager';

export interface OfflineMutationConfig<TVariables, TData> {
  mutationFn: (variables: TVariables) => Promise<TData>;
  entityType: string;
  operationType?: 'Create' | 'Update' | 'Delete';
  getEntityId?: (variables: TVariables) => string;
  invalidateQueryKeys?: any[][];
  onSuccess?: (data: TData | null, isOffline: boolean) => void;
  onError?: (error: any) => void;
}

export function useOfflineMutation<TVariables = any, TData = any>(
  config: OfflineMutationConfig<TVariables, TData>
) {
  const queryClient = useQueryClient();
  const isOnline = useSyncStore((s) => s.isOnline);

  return useMutation({
    mutationFn: async (variables: TVariables): Promise<{ data: TData | null; isOffline: boolean }> => {
      // If actively offline, queue directly
      if (!isOnline) {
        const entityId = config.getEntityId ? config.getEntityId(variables) : `temp_${Date.now()}`;
        await SyncQueue.enqueue({
          entityType: config.entityType,
          entityId,
          operationType: config.operationType || 'Create',
          payload: variables,
        });
        useSyncStore.getState().updateCounts();
        return { data: null, isOffline: true };
      }

      // If online, attempt network execution with offline fallback
      try {
        const result = await config.mutationFn(variables);
        return { data: result, isOffline: false };
      } catch (err: any) {
        // Fallback to queue if network failed
        const entityId = config.getEntityId ? config.getEntityId(variables) : `temp_${Date.now()}`;
        await SyncQueue.enqueue({
          entityType: config.entityType,
          entityId,
          operationType: config.operationType || 'Create',
          payload: variables,
        });
        useSyncStore.getState().updateCounts();
        return { data: null, isOffline: true };
      }
    },
    onSuccess: ({ data, isOffline }) => {
      if (config.invalidateQueryKeys) {
        config.invalidateQueryKeys.forEach((key) => {
          queryClient.invalidateQueries({ queryKey: key });
        });
      }
      if (config.onSuccess) {
        config.onSuccess(data, isOffline);
      }
    },
    onError: (err) => {
      if (config.onError) {
        config.onError(err);
      }
    },
  });
}
