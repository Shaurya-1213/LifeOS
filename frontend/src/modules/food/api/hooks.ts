import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { foodApi } from './food.endpoints';
import { IFoodItem, IFoodExperience } from '../types';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useOfflineMutation } from '@/modules/sync/hooks/useOfflineMutation';

export const foodKeys = {
  all: (workspaceId: string = 'default') => ['food', workspaceId] as const,
  dashboard: (workspaceId: string = 'default') => [...foodKeys.all(workspaceId), 'dashboard'] as const,
  analytics: (workspaceId: string = 'default') => [...foodKeys.all(workspaceId), 'analytics'] as const,
  items: (workspaceId: string = 'default') => [...foodKeys.all(workspaceId), 'items'] as const,
  item: (workspaceId: string = 'default', id: string = '') => [...foodKeys.all(workspaceId), 'items', id] as const,
  experiences: (workspaceId: string = 'default') => [...foodKeys.all(workspaceId), 'experiences'] as const,
  experience: (workspaceId: string = 'default', id: string = '') => [...foodKeys.all(workspaceId), 'experiences', id] as const,
  cuisines: (workspaceId: string = 'default') => [...foodKeys.all(workspaceId), 'cuisines'] as const,
};

// Queries
export const useFoodDashboard = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: foodKeys.dashboard(workspaceId), queryFn: foodApi.getDashboard });
};

export const useFoodAnalytics = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: foodKeys.analytics(workspaceId), queryFn: foodApi.getAnalytics });
};

export const useFoodItems = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: foodKeys.items(workspaceId), queryFn: foodApi.getFoodItems });
};

export const useFoodItem = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: foodKeys.item(workspaceId, id), queryFn: () => foodApi.getFoodItemById(id), enabled: !!id });
};

export const useFoodExperiences = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: foodKeys.experiences(workspaceId), queryFn: foodApi.getFoodExperiences });
};

export const useFoodExperience = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: foodKeys.experience(workspaceId, id), queryFn: () => foodApi.getFoodExperienceById(id), enabled: !!id });
};

export const useCuisines = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: foodKeys.cuisines(workspaceId), queryFn: foodApi.getCuisines });
};

// FoodItem Mutations
export const useCreateFoodItem = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: foodApi.createFoodItem,
    entityType: 'FoodItem',
    operationType: 'Create',
    invalidateQueryKeys: [
      foodKeys.all(workspaceId) as any,
      foodKeys.items(workspaceId) as any,
      foodKeys.dashboard(workspaceId) as any,
      foodKeys.analytics(workspaceId) as any,
    ],
  });
};

export const useUpdateFoodItem = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IFoodItem> }) => foodApi.updateFoodItem(id, data),
    entityType: 'FoodItem',
    operationType: 'Update',
    getEntityId: (vars) => vars.id,
    invalidateQueryKeys: [
      foodKeys.all(workspaceId) as any,
      foodKeys.items(workspaceId) as any,
      foodKeys.dashboard(workspaceId) as any,
      foodKeys.analytics(workspaceId) as any,
    ],
  });
};

export const useDeleteFoodItem = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: foodApi.deleteFoodItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foodKeys.items(workspaceId) });
      queryClient.invalidateQueries({ queryKey: foodKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: foodKeys.analytics(workspaceId) });
    }
  });
};

// FoodExperience Mutations
export const useCreateFoodExperience = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: foodApi.createFoodExperience,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foodKeys.experiences(workspaceId) });
      queryClient.invalidateQueries({ queryKey: foodKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: foodKeys.analytics(workspaceId) });
    }
  });
};

export const useUpdateFoodExperience = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IFoodExperience> }) => foodApi.updateFoodExperience(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foodKeys.experiences(workspaceId) });
      queryClient.invalidateQueries({ queryKey: foodKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: foodKeys.analytics(workspaceId) });
    }
  });
};

export const useDeleteFoodExperience = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: foodApi.deleteFoodExperience,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foodKeys.experiences(workspaceId) });
      queryClient.invalidateQueries({ queryKey: foodKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: foodKeys.analytics(workspaceId) });
    }
  });
};
