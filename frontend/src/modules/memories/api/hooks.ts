import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { memoriesApi } from './memories.endpoints';
import { IMemory, IAlbum, IJournal, IAchievement, IQuote, IReflection } from '../types';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useOfflineMutation } from '@/modules/sync/hooks/useOfflineMutation';

export const memoryKeys = {
  all: (workspaceId: string = 'default') => ['memories', workspaceId] as const,
  dashboard: (workspaceId: string = 'default') => [...memoryKeys.all(workspaceId), 'dashboard'] as const,
  memory: (workspaceId: string = 'default') => [...memoryKeys.all(workspaceId), 'memory'] as const,
  memoryDetail: (workspaceId: string = 'default', id: string = '') => [...memoryKeys.memory(workspaceId), id] as const,
  album: (workspaceId: string = 'default') => [...memoryKeys.all(workspaceId), 'album'] as const,
  albumDetail: (workspaceId: string = 'default', id: string = '') => [...memoryKeys.album(workspaceId), id] as const,
  journal: (workspaceId: string = 'default') => [...memoryKeys.all(workspaceId), 'journal'] as const,
  achievement: (workspaceId: string = 'default') => [...memoryKeys.all(workspaceId), 'achievement'] as const,
  achievementDetail: (workspaceId: string = 'default', id: string = '') => [...memoryKeys.achievement(workspaceId), id] as const,
  quote: (workspaceId: string = 'default') => [...memoryKeys.all(workspaceId), 'quote'] as const,
  reflection: (workspaceId: string = 'default') => [...memoryKeys.all(workspaceId), 'reflection'] as const,
};

export const useMemoryDashboard = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: memoryKeys.dashboard(workspaceId), queryFn: memoriesApi.getDashboard });
};

export const useMemories = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: memoryKeys.memory(workspaceId), queryFn: memoriesApi.getMemories });
};

export const useMemory = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: memoryKeys.memoryDetail(workspaceId, id),
    queryFn: () => memoriesApi.getMemoryById(id),
    enabled: !!id,
  });
};

export const useCreateMemory = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: memoriesApi.createMemory,
    entityType: 'Memory',
    operationType: 'Create',
    invalidateQueryKeys: [
      memoryKeys.all(workspaceId) as any,
      memoryKeys.memory(workspaceId) as any,
      memoryKeys.dashboard(workspaceId) as any,
    ],
  });
};

export const useUpdateMemory = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IMemory> }) => memoriesApi.updateMemory(id, data),
    entityType: 'Memory',
    operationType: 'Update',
    getEntityId: (vars) => vars.id,
    invalidateQueryKeys: [
      memoryKeys.all(workspaceId) as any,
      memoryKeys.memory(workspaceId) as any,
    ],
  });
};

export const useDeleteMemory = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (id: string) => memoriesApi.deleteMemory(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.memory(workspaceId) })
  });
};

export const useAlbums = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: memoryKeys.album(workspaceId), queryFn: memoriesApi.getAlbums });
};

export const useAlbum = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: memoryKeys.albumDetail(workspaceId, id),
    queryFn: () => memoriesApi.getAlbums().then(albums => albums.find(a => a._id === id)),
    enabled: !!id
  });
};

export const useCreateAlbum = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: memoriesApi.createAlbum,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.album(workspaceId) })
  });
};

export const useJournals = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: memoryKeys.journal(workspaceId), queryFn: memoriesApi.getJournals });
};

export const useCreateJournal = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: memoriesApi.createJournal,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.journal(workspaceId) })
  });
};

export const useAchievements = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: memoryKeys.achievement(workspaceId), queryFn: memoriesApi.getAchievements });
};

export const useAchievement = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: memoryKeys.achievementDetail(workspaceId, id),
    queryFn: () => memoriesApi.getAchievements().then(items => items.find(a => a._id === id)),
    enabled: !!id
  });
};

export const useCreateAchievement = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: memoriesApi.createAchievement,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.achievement(workspaceId) })
  });
};

export const useQuotes = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: memoryKeys.quote(workspaceId), queryFn: memoriesApi.getQuotes });
};

export const useCreateQuote = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: memoriesApi.createQuote,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.quote(workspaceId) })
  });
};

export const useReflections = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: memoryKeys.reflection(workspaceId), queryFn: memoriesApi.getReflections });
};

export const useCreateReflection = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: memoriesApi.createReflection,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoryKeys.reflection(workspaceId) })
  });
};
