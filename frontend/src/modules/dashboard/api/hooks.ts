import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { DashboardEndpoints } from './dashboard.endpoints';

export function useDashboard() {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: () => DashboardEndpoints.getDashboard(false),
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });
}

export function useRefreshDashboard() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: () => DashboardEndpoints.getDashboard(true),
    onSuccess: (data) => {
      queryClient.setQueryData(['dashboard'], data);
    }
  });
}
