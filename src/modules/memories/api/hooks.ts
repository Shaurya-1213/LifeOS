import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { memoriesApi } from './memories.endpoints';
import { IMemory } from '../types';

export const memoryKeys = {
  all: ['memories'] as const,
  dashboard: () => [...memoryKeys.all, 'dashboard'] as const,
  memory: () => [...memoryKeys.all, 'memory'] as const,
  album: () => [...memoryKeys.all, 'album'] as const,
  journal: () => [...memoryKeys.all, 'journal'] as const,
  achievement: () => [...memoryKeys.all, 'achievement'] as const,
  quote: () => [...memoryKeys.all, 'quote'] as const,
  reflection: () => [...memoryKeys.all, 'reflection'] as const,
};

export const useMemoryDashboard = () => useQuery({ queryKey: memoryKeys.dashboard(), queryFn: memoriesApi.getDashboard });
export const useMemories = () => useQuery({ queryKey: memoryKeys.memory(), queryFn: memoriesApi.getMemories });
export const useMemory = (id: string) => useQuery({ queryKey: [...memoryKeys.memory(), id], queryFn: () => memoriesApi.getMemoryById(id), enabled: !!id });
export const useCreateMemory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: memoriesApi.createMemory,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.memory() })
  });
};
export const useUpdateMemory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IMemory> }) => memoriesApi.updateMemory(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.memory() })
  });
};
export const useDeleteMemory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: memoriesApi.deleteMemory,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.memory() })
  });
};
export const useAlbums = () => useQuery({ queryKey: memoryKeys.album(), queryFn: memoriesApi.getAlbums });
export const useJournals = () => useQuery({ queryKey: memoryKeys.journal(), queryFn: memoriesApi.getJournals });
export const useAchievements = () => useQuery({ queryKey: memoryKeys.achievement(), queryFn: memoriesApi.getAchievements });
export const useQuotes = () => useQuery({ queryKey: memoryKeys.quote(), queryFn: memoriesApi.getQuotes });
export const useReflections = () => useQuery({ queryKey: memoryKeys.reflection(), queryFn: memoriesApi.getReflections });
