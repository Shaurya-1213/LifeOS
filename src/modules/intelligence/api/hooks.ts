import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { IntelligenceEndpoints } from './intelligence.endpoints';

export function useIntelligenceDashboard() {
  return useQuery({
    queryKey: ['intelligence', 'dashboard'],
    queryFn: IntelligenceEndpoints.getDashboard,
    staleTime: 1000 * 60 * 5,
  });
}

export function useIntelligenceRefresh() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: IntelligenceEndpoints.refresh,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['intelligence'] });
    }
  });
}

export function useInsights() {
  return useQuery({
    queryKey: ['intelligence', 'insights'],
    queryFn: IntelligenceEndpoints.getInsights
  });
}

export function useRecommendations() {
  return useQuery({
    queryKey: ['intelligence', 'recommendations'],
    queryFn: IntelligenceEndpoints.getRecommendations
  });
}

export function useDismissInsight() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => IntelligenceEndpoints.dismiss(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['intelligence'] });
    }
  });
}
