import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { lifecycleApi, ILifecycleItem } from './lifecycle.endpoints';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export const lifecycleKeys = {
  all: (workspaceId: string = 'default') => ['lifecycle', workspaceId] as const,
  archived: (workspaceId: string = 'default') => [...lifecycleKeys.all(workspaceId), 'archived'] as const,
  recentlyDeleted: (workspaceId: string = 'default') => [...lifecycleKeys.all(workspaceId), 'recentlyDeleted'] as const,
};

export const useArchivedItems = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: lifecycleKeys.archived(workspaceId),
    queryFn: lifecycleApi.getArchived,
  });
};

export const useRecentlyDeletedItems = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: lifecycleKeys.recentlyDeleted(workspaceId),
    queryFn: lifecycleApi.getRecentlyDeleted,
  });
};

export const useArchiveEntity = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);

  return useMutation({
    mutationFn: ({ entityType, id }: { entityType: string; id: string }) =>
      lifecycleApi.archive(entityType, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lifecycleKeys.all(workspaceId) });
    },
  });
};

export const useRestoreEntity = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);

  return useMutation({
    mutationFn: ({ entityType, id }: { entityType: string; id: string }) =>
      lifecycleApi.restore(entityType, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lifecycleKeys.all(workspaceId) });
    },
  });
};

export const usePermanentDeleteEntity = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);

  return useMutation({
    mutationFn: ({ entityType, id }: { entityType: string; id: string }) =>
      lifecycleApi.permanentDelete(entityType, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lifecycleKeys.all(workspaceId) });
    },
  });
};
