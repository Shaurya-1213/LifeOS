import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { SyncEndpoints } from './sync.endpoints';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export function useSyncStatus() {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['sync', workspaceId, 'status'],
    queryFn: () => SyncEndpoints.getStatus(),
    refetchInterval: 10000 // Poll every 10s for demo
  });
}

export function useSyncConflicts() {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['sync', workspaceId, 'conflicts'],
    queryFn: () => SyncEndpoints.getConflicts()
  });
}

export function usePushChanges() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ deviceId, operations }: { deviceId: string, operations: any[] }) => 
      SyncEndpoints.pushChanges(deviceId, operations),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['sync'] })
  });
}
