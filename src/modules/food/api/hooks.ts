import { useQuery } from '@tanstack/react-query';
import { foodApi } from './food.endpoints';

export const foodKeys = {
  all: ['food'] as const,
  dashboard: () => [...foodKeys.all, 'dashboard'] as const,
  analytics: () => [...foodKeys.all, 'analytics'] as const,
  items: () => [...foodKeys.all, 'items'] as const,
  experiences: () => [...foodKeys.all, 'experiences'] as const,
};

export const useFoodDashboard = () => useQuery({ queryKey: foodKeys.dashboard(), queryFn: foodApi.getDashboard });
export const useFoodAnalytics = () => useQuery({ queryKey: foodKeys.analytics(), queryFn: foodApi.getAnalytics });
export const useFoodItems = () => useQuery({ queryKey: foodKeys.items(), queryFn: foodApi.getFoodItems });
export const useFoodExperiences = () => useQuery({ queryKey: foodKeys.experiences(), queryFn: foodApi.getFoodExperiences });
