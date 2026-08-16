import { useQuery } from '@tanstack/react-query';
import { GraphEndpoints } from './graph.endpoints';

export function useGraphContext(entityId: string, hydrate: boolean = true) {
  return useQuery({
    queryKey: ['graph', 'context', entityId, hydrate],
    queryFn: () => GraphEndpoints.getContext(entityId, hydrate),
    enabled: !!entityId
  });
}

export function useGraphStatistics() {
  return useQuery({
    queryKey: ['graph', 'statistics'],
    queryFn: () => GraphEndpoints.getStatistics()
  });
}
