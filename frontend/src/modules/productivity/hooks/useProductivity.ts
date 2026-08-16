import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productivityApi } from '../api/productivity.api';
import { IRoutine, ITask, IEvent, IBirthday } from '../types/productivity';

export const useProductivity = () => {
  const queryClient = useQueryClient();

  // Analytics
  const useAnalytics = () => useQuery({
    queryKey: ['productivity', 'analytics'],
    queryFn: productivityApi.getAnalytics
  });

  // Routines
  const useRoutines = () => useQuery({
    queryKey: ['productivity', 'routines'],
    queryFn: productivityApi.getRoutines
  });

  const updateRoutineMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IRoutine> }) => 
      productivityApi.updateRoutine(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productivity', 'routines'] });
      queryClient.invalidateQueries({ queryKey: ['productivity', 'analytics'] });
    }
  });

  // Tasks
  const useTasks = () => useQuery({
    queryKey: ['productivity', 'tasks'],
    queryFn: productivityApi.getTasks
  });

  const createTaskMutation = useMutation({
    mutationFn: productivityApi.createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productivity', 'tasks'] });
      queryClient.invalidateQueries({ queryKey: ['productivity', 'analytics'] });
    }
  });

  const updateTaskMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ITask> }) => 
      productivityApi.updateTask(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productivity', 'tasks'] });
      queryClient.invalidateQueries({ queryKey: ['productivity', 'analytics'] });
    }
  });

  // Events
  const useEvents = () => useQuery({
    queryKey: ['productivity', 'events'],
    queryFn: productivityApi.getEvents
  });

  // Birthdays
  const useBirthdays = () => useQuery({
    queryKey: ['productivity', 'birthdays'],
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
