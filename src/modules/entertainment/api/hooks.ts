import { useQuery } from '@tanstack/react-query';
import { entertainmentApi } from './entertainment.endpoints';

export const entertainmentKeys = {
  all: ['entertainment'] as const,
  dashboard: () => [...entertainmentKeys.all, 'dashboard'] as const,
  analytics: () => [...entertainmentKeys.all, 'analytics'] as const,
  media: () => [...entertainmentKeys.all, 'media'] as const,
};

export const useEntertainmentDashboard = () => useQuery({ queryKey: entertainmentKeys.dashboard(), queryFn: entertainmentApi.getDashboard });
export const useEntertainmentAnalytics = () => useQuery({ queryKey: entertainmentKeys.analytics(), queryFn: entertainmentApi.getAnalytics });
export const useMediaItems = () => useQuery({ queryKey: entertainmentKeys.media(), queryFn: entertainmentApi.getMediaItems });
