import { useQuery } from '@tanstack/react-query';
import { TimelineEndpoints } from './timeline.endpoints';
import { useTimelineStore } from '../state/TimelineStore';

export function useTimeline() {
  const filter = useTimelineStore((state) => state.filter);

  return useQuery({
    queryKey: ['timeline', filter],
    queryFn: () => TimelineEndpoints.getTimeline(filter)
  });
}

export function useTimelineCollections() {
  return useQuery({
    queryKey: ['timeline', 'collections'],
    queryFn: () => TimelineEndpoints.getCollections()
  });
}
