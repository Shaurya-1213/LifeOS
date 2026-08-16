import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { foodApi } from './food.endpoints';
import { IFoodItem, IFoodExperience } from '../types';

export const foodKeys = {
  all: ['food'] as const,
  dashboard: () => [...foodKeys.all, 'dashboard'] as const,
  analytics: () => [...foodKeys.all, 'analytics'] as const,
  items: () => [...foodKeys.all, 'items'] as const,
  item: (id: string) => [...foodKeys.all, 'items', id] as const,
  experiences: () => [...foodKeys.all, 'experiences'] as const,
  experience: (id: string) => [...foodKeys.all, 'experiences', id] as const,
  cuisines: () => [...foodKeys.all, 'cuisines'] as const,
};

// Queries
export const useFoodDashboard = () => useQuery({ queryKey: foodKeys.dashboard(), queryFn: foodApi.getDashboard });
export const useFoodAnalytics = () => useQuery({ queryKey: foodKeys.analytics(), queryFn: foodApi.getAnalytics });
export const useFoodItems = () => useQuery({ queryKey: foodKeys.items(), queryFn: foodApi.getFoodItems });
export const useFoodItem = (id: string) => useQuery({ queryKey: foodKeys.item(id), queryFn: () => foodApi.getFoodItemById(id), enabled: !!id });
export const useFoodExperiences = () => useQuery({ queryKey: foodKeys.experiences(), queryFn: foodApi.getFoodExperiences });
export const useFoodExperience = (id: string) => useQuery({ queryKey: foodKeys.experience(id), queryFn: () => foodApi.getFoodExperienceById(id), enabled: !!id });
export const useCuisines = () => useQuery({ queryKey: foodKeys.cuisines(), queryFn: foodApi.getCuisines });

// FoodItem Mutations
export const useCreateFoodItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: foodApi.createFoodItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foodKeys.items() });
      queryClient.invalidateQueries({ queryKey: foodKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: foodKeys.analytics() });
    }
  });
};

export const useUpdateFoodItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IFoodItem> }) => foodApi.updateFoodItem(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foodKeys.items() });
      queryClient.invalidateQueries({ queryKey: foodKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: foodKeys.analytics() });
    }
  });
};

export const useDeleteFoodItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: foodApi.deleteFoodItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foodKeys.items() });
      queryClient.invalidateQueries({ queryKey: foodKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: foodKeys.analytics() });
    }
  });
};

// FoodExperience Mutations
export const useCreateFoodExperience = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: foodApi.createFoodExperience,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foodKeys.experiences() });
      queryClient.invalidateQueries({ queryKey: foodKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: foodKeys.analytics() });
    }
  });
};

export const useUpdateFoodExperience = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IFoodExperience> }) => foodApi.updateFoodExperience(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foodKeys.experiences() });
      queryClient.invalidateQueries({ queryKey: foodKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: foodKeys.analytics() });
    }
  });
};

export const useDeleteFoodExperience = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: foodApi.deleteFoodExperience,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: foodKeys.experiences() });
      queryClient.invalidateQueries({ queryKey: foodKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: foodKeys.analytics() });
    }
  });
};
