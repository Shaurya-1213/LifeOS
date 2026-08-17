import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { NotificationEndpoints, NotificationQueryParams } from './notification.endpoints';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export function useNotifications(params?: NotificationQueryParams) {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['notifications', workspaceId, params],
    queryFn: () => NotificationEndpoints.getNotifications(params),
    refetchInterval: 1000 * 30, // Refetch every 30s
  });
}

export function useNotificationActions() {
  const queryClient = useQueryClient();

  const readMutation = useMutation({
    mutationFn: (id: string) => NotificationEndpoints.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });

  const markAllReadMutation = useMutation({
    mutationFn: () => NotificationEndpoints.markAllAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });

  const dismissMutation = useMutation({
    mutationFn: (id: string) => NotificationEndpoints.dismiss(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });

  const completeMutation = useMutation({
    mutationFn: (id: string) => NotificationEndpoints.complete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => NotificationEndpoints.deleteNotification(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });

  return {
    read: readMutation.mutate,
    markAllRead: markAllReadMutation.mutate,
    dismiss: dismissMutation.mutate,
    complete: completeMutation.mutate,
    deleteNotification: deleteMutation.mutate,
  };
}
