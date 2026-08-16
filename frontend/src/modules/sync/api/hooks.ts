import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { SyncEndpoints } from './sync.endpoints';

export function useSyncStatus() {
  return useQuery({
    queryKey: ['sync', 'status'],
    queryFn: () => SyncEndpoints.getStatus(),
    refetchInterval: 10000 // Poll every 10s for demo
  });
}

export function useSyncConflicts() {
  return useQuery({
    queryKey: ['sync', 'conflicts'],
    queryFn: () => SyncEndpoints.getConflicts()
  });
}

export function usePushChanges() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ deviceId, operations }: { deviceId: string, operations: any[] }) => 
      SyncEndpoints.pushChanges(deviceId, operations),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['sync', 'status'] })
  });
}
