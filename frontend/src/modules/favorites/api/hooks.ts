import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { favoritesApi, IFavoriteItem } from './favorites.endpoints';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export const favoriteKeys = {
  all: (workspaceId: string = 'default') => ['favorites', workspaceId] as const,
  list: (workspaceId: string = 'default', entityType?: string) =>
    [...favoriteKeys.all(workspaceId), 'list', entityType || 'All'] as const,
};

export const useFavorites = (entityType?: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: favoriteKeys.list(workspaceId, entityType),
    queryFn: () => favoritesApi.getFavorites({ entityType }),
  });
};

export const useToggleFavorite = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);

  return useMutation({
    mutationFn: favoritesApi.toggleFavorite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: favoriteKeys.all(workspaceId) });
    },
  });
};

export const useRemoveFavorite = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);

  return useMutation({
    mutationFn: favoritesApi.removeFavorite,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: favoriteKeys.all(workspaceId) });
    },
  });
};
