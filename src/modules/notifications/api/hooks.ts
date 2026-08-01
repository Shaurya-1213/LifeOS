import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { NotificationEndpoints } from './notification.endpoints';

export function useNotifications() {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: () => NotificationEndpoints.getNotifications(),
    refetchInterval: 1000 * 60, // Refetch every minute
  });
}

export function useNotificationActions() {
  const queryClient = useQueryClient();
  
  const readMutation = useMutation({
    mutationFn: (id: string) => NotificationEndpoints.markAsRead(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] })
  });

  const dismissMutation = useMutation({
    mutationFn: (id: string) => NotificationEndpoints.dismiss(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] })
  });

  const completeMutation = useMutation({
    mutationFn: (id: string) => NotificationEndpoints.complete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] })
  });

  return { read: readMutation.mutate, dismiss: dismissMutation.mutate, complete: completeMutation.mutate };
}
