import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productivityApi } from '../api/productivity.api';
import { IRoutine, ITask, IEvent, IBirthday } from '../types/productivity';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export const productivityKeys = {
  all: (workspaceId: string = 'default') => ['productivity', workspaceId] as const,
  analytics: (workspaceId: string = 'default') => [...productivityKeys.all(workspaceId), 'analytics'] as const,
  routines: (workspaceId: string = 'default') => [...productivityKeys.all(workspaceId), 'routines'] as const,
  tasks: (workspaceId: string = 'default') => [...productivityKeys.all(workspaceId), 'tasks'] as const,
  events: (workspaceId: string = 'default') => [...productivityKeys.all(workspaceId), 'events'] as const,
  birthdays: (workspaceId: string = 'default') => [...productivityKeys.all(workspaceId), 'birthdays'] as const,
};

export const useProductivity = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);

  // Analytics
  const useAnalytics = () => useQuery({
    queryKey: productivityKeys.analytics(workspaceId),
    queryFn: productivityApi.getAnalytics
  });

  // Routines
  const useRoutines = () => useQuery({
    queryKey: productivityKeys.routines(workspaceId),
    queryFn: productivityApi.getRoutines
  });

  const updateRoutineMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IRoutine> }) => 
      productivityApi.updateRoutine(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productivityKeys.routines(workspaceId) });
      queryClient.invalidateQueries({ queryKey: productivityKeys.analytics(workspaceId) });
    }
  });

  // Tasks
  const useTasks = () => useQuery({
    queryKey: productivityKeys.tasks(workspaceId),
    queryFn: productivityApi.getTasks
  });

  const createTaskMutation = useMutation({
    mutationFn: productivityApi.createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productivityKeys.tasks(workspaceId) });
      queryClient.invalidateQueries({ queryKey: productivityKeys.analytics(workspaceId) });
    }
  });

  const updateTaskMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ITask> }) => 
      productivityApi.updateTask(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productivityKeys.tasks(workspaceId) });
      queryClient.invalidateQueries({ queryKey: productivityKeys.analytics(workspaceId) });
    }
  });

  // Events
  const useEvents = () => useQuery({
    queryKey: productivityKeys.events(workspaceId),
    queryFn: productivityApi.getEvents
  });

  // Birthdays
  const useBirthdays = () => useQuery({
    queryKey: productivityKeys.birthdays(workspaceId),
    queryFn: productivityApi.getBirthdays
  });

  return {
    useAnalytics,
    useRoutines,
    updateRoutineMutation,
    useTasks,
    createTaskMutation,
    updateTaskMutation,
    useEvents,
    useBirthdays
  };
};
