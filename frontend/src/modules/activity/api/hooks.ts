import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { activityApi, ActivityFilterParams } from './activity.endpoints';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export const activityKeys = {
  all: (workspaceId: string = 'default') => ['activity', workspaceId] as const,
  feed: (workspaceId: string = 'default', filters?: ActivityFilterParams) =>
    [...activityKeys.all(workspaceId), 'feed', filters || {}] as const,
};

export const useActivityFeed = (filters?: ActivityFilterParams) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: activityKeys.feed(workspaceId, filters),
    queryFn: () => activityApi.getFeed(filters),
  });
};

export const useRecordView = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);

  return useMutation({
    mutationFn: activityApi.recordView,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: activityKeys.all(workspaceId) });
    },
  });
};
