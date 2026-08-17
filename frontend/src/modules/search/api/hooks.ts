import { useQuery } from '@tanstack/react-query';
import { SearchEndpoints } from './search.endpoints';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export function useGlobalSearch(query: string, options?: any) {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['globalSearch', workspaceId, query, options],
    queryFn: () => SearchEndpoints.executeGlobalSearch(query, options),
    enabled: !!query && query.trim().length > 0,
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });
}

export function useSearchDiagnostics() {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['searchDiagnostics', workspaceId],
    queryFn: () => SearchEndpoints.getDiagnostics(),
  });
}
