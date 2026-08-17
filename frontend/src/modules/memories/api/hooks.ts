import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { memoriesApi } from './memories.endpoints';
import { IMemory, IAlbum, IJournal, IAchievement, IQuote, IReflection } from '../types';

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

export const useMemoryDashboard = () =>
  useQuery({ queryKey: memoryKeys.dashboard(), queryFn: memoriesApi.getDashboard });

export const useMemories = () =>
  useQuery({ queryKey: memoryKeys.memory(), queryFn: memoriesApi.getMemories });

export const useMemory = (id: string) =>
  useQuery({ queryKey: [...memoryKeys.memory(), id], queryFn: () => memoriesApi.getMemoryById(id), enabled: !!id });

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
    onSuccess: (res, vars) => {
      queryClient.invalidateQueries({ queryKey: memoryKeys.memory() });
      queryClient.invalidateQueries({ queryKey: [...memoryKeys.memory(), vars.id] });
    }
  });
};

export const useDeleteMemory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => memoriesApi.deleteMemory(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.memory() })
  });
};

export const useAlbums = () =>
  useQuery({ queryKey: memoryKeys.album(), queryFn: memoriesApi.getAlbums });

export const useAlbum = (id: string) =>
  useQuery({
    queryKey: [...memoryKeys.album(), id],
    queryFn: () => memoriesApi.getAlbums().then(albums => albums.find(a => a._id === id)),
    enabled: !!id
  });

export const useCreateAlbum = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: memoriesApi.createAlbum,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.album() })
  });
};

export const useJournals = () =>
  useQuery({ queryKey: memoryKeys.journal(), queryFn: memoriesApi.getJournals });

export const useCreateJournal = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: memoriesApi.createJournal,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.journal() })
  });
};

export const useAchievements = () =>
  useQuery({ queryKey: memoryKeys.achievement(), queryFn: memoriesApi.getAchievements });

export const useAchievement = (id: string) =>
  useQuery({
    queryKey: [...memoryKeys.achievement(), id],
    queryFn: () => memoriesApi.getAchievements().then(items => items.find(a => a._id === id)),
    enabled: !!id
  });

export const useCreateAchievement = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: memoriesApi.createAchievement,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.achievement() })
  });
};

export const useQuotes = () =>
  useQuery({ queryKey: memoryKeys.quote(), queryFn: memoriesApi.getQuotes });

export const useCreateQuote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: memoriesApi.createQuote,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.quote() })
  });
};

export const useReflections = () =>
  useQuery({ queryKey: memoryKeys.reflection(), queryFn: memoriesApi.getReflections });

export const useCreateReflection = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: memoriesApi.createReflection,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.reflection() })
  });
};
