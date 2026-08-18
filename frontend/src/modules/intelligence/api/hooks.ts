import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { IntelligenceEndpoints } from './intelligence.endpoints';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export function useDailyBrief() {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['intelligence', workspaceId, 'daily-brief'],
    queryFn: IntelligenceEndpoints.getDailyBrief,
    staleTime: 1000 * 60 * 5,
  });
}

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
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useMutation({
    mutationFn: IntelligenceEndpoints.refresh,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['intelligence'] });
    },
  });
}

export function useInsights(params?: { status?: string; domain?: string }) {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['intelligence', workspaceId, 'insights', params || {}],
    queryFn: () => IntelligenceEndpoints.getInsights(params),
  });
}

export function useRecommendations(params?: { status?: string; domain?: string }) {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['intelligence', workspaceId, 'recommendations', params || {}],
    queryFn: () => IntelligenceEndpoints.getRecommendations(params),
  });
}

export function usePatterns(params?: { domain?: string }) {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['intelligence', workspaceId, 'patterns', params || {}],
    queryFn: () => IntelligenceEndpoints.getPatterns(params),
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

export function useSnoozeInsight() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, days }: { id: string; days?: number }) => IntelligenceEndpoints.snooze(id, days),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['intelligence'] });
    },
  });
}
