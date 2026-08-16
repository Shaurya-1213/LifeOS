import { useQuery } from '@tanstack/react-query';
import { SearchEndpoints } from './search.endpoints';

export function useGlobalSearch(query: string, options?: any) {
  return useQuery({
    queryKey: ['globalSearch', query, options],
    queryFn: () => SearchEndpoints.executeGlobalSearch(query, options),
    enabled: !!query && query.trim().length > 0,
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });
}

export function useSearchDiagnostics() {
  return useQuery({
    queryKey: ['searchDiagnostics'],
    queryFn: () => SearchEndpoints.getDiagnostics(),
  });
}
