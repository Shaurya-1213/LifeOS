import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { entertainmentApi } from './entertainment.endpoints';
import { IMediaItem } from '../types';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useOfflineMutation } from '@/modules/sync/hooks/useOfflineMutation';

export const entertainmentKeys = {
  all: (workspaceId: string = 'default') => ['entertainment', workspaceId] as const,
  dashboard: (workspaceId: string = 'default') => [...entertainmentKeys.all(workspaceId), 'dashboard'] as const,
  analytics: (workspaceId: string = 'default') => [...entertainmentKeys.all(workspaceId), 'analytics'] as const,
  media: (workspaceId: string = 'default') => [...entertainmentKeys.all(workspaceId), 'media'] as const,
  mediaItem: (workspaceId: string = 'default', id: string = '') => [...entertainmentKeys.media(workspaceId), id] as const,
  genres: (workspaceId: string = 'default') => [...entertainmentKeys.all(workspaceId), 'genres'] as const,
  platforms: (workspaceId: string = 'default') => [...entertainmentKeys.all(workspaceId), 'platforms'] as const,
};

// Queries
export const useEntertainmentDashboard = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: entertainmentKeys.dashboard(workspaceId), queryFn: entertainmentApi.getDashboard });
};

export const useEntertainmentAnalytics = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: entertainmentKeys.analytics(workspaceId), queryFn: entertainmentApi.getAnalytics });
};

export const useMediaItems = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: entertainmentKeys.media(workspaceId), queryFn: entertainmentApi.getMediaItems });
};

export const useMediaItem = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: entertainmentKeys.mediaItem(workspaceId, id), queryFn: () => entertainmentApi.getMediaItemById(id), enabled: !!id });
};

export const useGenres = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: entertainmentKeys.genres(workspaceId), queryFn: entertainmentApi.getGenres });
};

export const usePlatforms = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: entertainmentKeys.platforms(workspaceId), queryFn: entertainmentApi.getPlatforms });
};

// MediaItem Mutations
export const useCreateMediaItem = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: entertainmentApi.createMediaItem,
    entityType: 'MediaItem',
    operationType: 'Create',
    invalidateQueryKeys: [
      entertainmentKeys.all(workspaceId) as any,
      entertainmentKeys.media(workspaceId) as any,
      entertainmentKeys.dashboard(workspaceId) as any,
      entertainmentKeys.analytics(workspaceId) as any,
    ],
  });
};

export const useUpdateMediaItem = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IMediaItem> }) => entertainmentApi.updateMediaItem(id, data),
    entityType: 'MediaItem',
    operationType: 'Update',
    getEntityId: (vars) => vars.id,
    invalidateQueryKeys: [
      entertainmentKeys.all(workspaceId) as any,
      entertainmentKeys.media(workspaceId) as any,
      entertainmentKeys.dashboard(workspaceId) as any,
      entertainmentKeys.analytics(workspaceId) as any,
    ],
  });
};

export const useDeleteMediaItem = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: entertainmentApi.deleteMediaItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: entertainmentKeys.media(workspaceId) });
      queryClient.invalidateQueries({ queryKey: entertainmentKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: entertainmentKeys.analytics(workspaceId) });
    }
  });
};
