import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { DashboardEndpoints } from './dashboard.endpoints';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export function useDashboard() {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);

  return useQuery({
    queryKey: ['dashboard', workspaceId],
    queryFn: () => DashboardEndpoints.getDashboard(false),
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });
}

export function useRefreshDashboard() {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  
  return useMutation({
    mutationFn: () => DashboardEndpoints.getDashboard(true),
    onSuccess: (data) => {
      queryClient.setQueryData(['dashboard', workspaceId], data);
    }
  });
}
