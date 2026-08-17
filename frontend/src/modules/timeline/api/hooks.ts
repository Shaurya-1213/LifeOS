import { useQuery } from '@tanstack/react-query';
import { TimelineEndpoints } from './timeline.endpoints';
import { useTimelineStore } from '../state/TimelineStore';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export function useTimeline() {
  const filter = useTimelineStore((state) => state.filter);
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['timeline', workspaceId, filter],
    queryFn: () => TimelineEndpoints.getTimeline(filter),
  });
}

export function useTimelineCollections() {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['timeline', workspaceId, 'collections'],
    queryFn: () => TimelineEndpoints.getCollections(),
  });
}
