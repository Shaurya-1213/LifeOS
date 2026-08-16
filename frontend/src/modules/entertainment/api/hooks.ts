import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { entertainmentApi } from './entertainment.endpoints';
import { IMediaItem } from '../types';

export const entertainmentKeys = {
  all: ['entertainment'] as const,
  dashboard: () => [...entertainmentKeys.all, 'dashboard'] as const,
  analytics: () => [...entertainmentKeys.all, 'analytics'] as const,
  media: () => [...entertainmentKeys.all, 'media'] as const,
  mediaItem: (id: string) => [...entertainmentKeys.all, 'media', id] as const,
  genres: () => [...entertainmentKeys.all, 'genres'] as const,
  platforms: () => [...entertainmentKeys.all, 'platforms'] as const,
};

// Queries
export const useEntertainmentDashboard = () => useQuery({ queryKey: entertainmentKeys.dashboard(), queryFn: entertainmentApi.getDashboard });
export const useEntertainmentAnalytics = () => useQuery({ queryKey: entertainmentKeys.analytics(), queryFn: entertainmentApi.getAnalytics });
export const useMediaItems = () => useQuery({ queryKey: entertainmentKeys.media(), queryFn: entertainmentApi.getMediaItems });
export const useMediaItem = (id: string) => useQuery({ queryKey: entertainmentKeys.mediaItem(id), queryFn: () => entertainmentApi.getMediaItemById(id), enabled: !!id });
export const useGenres = () => useQuery({ queryKey: entertainmentKeys.genres(), queryFn: entertainmentApi.getGenres });
export const usePlatforms = () => useQuery({ queryKey: entertainmentKeys.platforms(), queryFn: entertainmentApi.getPlatforms });

// MediaItem Mutations
export const useCreateMediaItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: entertainmentApi.createMediaItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: entertainmentKeys.media() });
      queryClient.invalidateQueries({ queryKey: entertainmentKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: entertainmentKeys.analytics() });
    }
  });
};

export const useUpdateMediaItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IMediaItem> }) => entertainmentApi.updateMediaItem(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: entertainmentKeys.media() });
      queryClient.invalidateQueries({ queryKey: entertainmentKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: entertainmentKeys.analytics() });
    }
  });
};

export const useDeleteMediaItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: entertainmentApi.deleteMediaItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: entertainmentKeys.media() });
      queryClient.invalidateQueries({ queryKey: entertainmentKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: entertainmentKeys.analytics() });
    }
  });
};
