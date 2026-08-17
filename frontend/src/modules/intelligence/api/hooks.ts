import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { IntelligenceEndpoints } from './intelligence.endpoints';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export function useIntelligenceDashboard() {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['intelligence', workspaceId, 'dashboard'],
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
    },
  });
}

export function useInsights() {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['intelligence', workspaceId, 'insights'],
    queryFn: IntelligenceEndpoints.getInsights,
  });
}

export function useRecommendations() {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['intelligence', workspaceId, 'recommendations'],
    queryFn: IntelligenceEndpoints.getRecommendations,
  });
}

export function useDismissInsight() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => IntelligenceEndpoints.dismiss(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['intelligence'] });
    },
  });
}
