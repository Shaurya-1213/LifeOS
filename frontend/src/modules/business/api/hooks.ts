import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { businessApi } from './business.endpoints';
import { ICompany, IProject, IBusinessIdea, IClient, IMeeting } from '../types';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export const businessKeys = {
  all: (workspaceId: string = 'default') => ['business', workspaceId] as const,
  dashboard: (workspaceId: string = 'default') => [...businessKeys.all(workspaceId), 'dashboard'] as const,
  analytics: (workspaceId: string = 'default') => [...businessKeys.all(workspaceId), 'analytics'] as const,
  companies: (workspaceId: string = 'default') => [...businessKeys.all(workspaceId), 'companies'] as const,
  company: (workspaceId: string = 'default', id: string = '') => [...businessKeys.all(workspaceId), 'companies', id] as const,
  projects: (workspaceId: string = 'default') => [...businessKeys.all(workspaceId), 'projects'] as const,
  project: (workspaceId: string = 'default', id: string = '') => [...businessKeys.all(workspaceId), 'projects', id] as const,
  ideas: (workspaceId: string = 'default') => [...businessKeys.all(workspaceId), 'ideas'] as const,
  idea: (workspaceId: string = 'default', id: string = '') => [...businessKeys.all(workspaceId), 'ideas', id] as const,
  clients: (workspaceId: string = 'default') => [...businessKeys.all(workspaceId), 'clients'] as const,
  client: (workspaceId: string = 'default', id: string = '') => [...businessKeys.all(workspaceId), 'clients', id] as const,
  meetings: (workspaceId: string = 'default') => [...businessKeys.all(workspaceId), 'meetings'] as const,
  meeting: (workspaceId: string = 'default', id: string = '') => [...businessKeys.all(workspaceId), 'meetings', id] as const,
};

// Queries
export const useBusinessDashboard = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: businessKeys.dashboard(workspaceId), queryFn: businessApi.getDashboard });
};

export const useBusinessAnalytics = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: businessKeys.analytics(workspaceId), queryFn: businessApi.getAnalytics });
};

export const useCompanies = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: businessKeys.companies(workspaceId), queryFn: businessApi.getCompanies });
};

export const useCompany = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: businessKeys.company(workspaceId, id),
    queryFn: () => businessApi.getCompanyById(id),
    enabled: !!id,
  });
};

export const useProjects = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: businessKeys.projects(workspaceId), queryFn: businessApi.getProjects });
};

export const useProject = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: businessKeys.project(workspaceId, id),
    queryFn: () => businessApi.getProjectById(id),
    enabled: !!id,
  });
};

export const useIdeas = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: businessKeys.ideas(workspaceId), queryFn: businessApi.getIdeas });
};

export const useIdea = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: businessKeys.idea(workspaceId, id),
    queryFn: () => businessApi.getIdeaById(id),
    enabled: !!id,
  });
};

export const useClients = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: businessKeys.clients(workspaceId), queryFn: businessApi.getClients });
};

export const useClient = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: businessKeys.client(workspaceId, id),
    queryFn: () => businessApi.getClientById(id),
    enabled: !!id,
  });
};

export const useMeetings = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: businessKeys.meetings(workspaceId), queryFn: businessApi.getMeetings });
};

export const useMeeting = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: businessKeys.meeting(workspaceId, id),
    queryFn: () => businessApi.getMeetingById(id),
    enabled: !!id,
  });
};

// Company Mutations
export const useCreateCompany = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (data: Partial<ICompany>) => businessApi.createCompany(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.companies(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

export const useUpdateCompany = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ICompany> }) =>
      businessApi.updateCompany(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: businessKeys.companies(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.company(workspaceId, variables.id) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

export const useDeleteCompany = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (id: string) => businessApi.deleteCompany(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.companies(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

// Project Mutations
export const useCreateProject = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (data: Partial<IProject>) => businessApi.createProject(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.projects(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

export const useUpdateProject = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IProject> }) =>
      businessApi.updateProject(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: businessKeys.projects(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.project(workspaceId, variables.id) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

export const useDeleteProject = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (id: string) => businessApi.deleteProject(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.projects(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

// Idea Mutations
export const useCreateIdea = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (data: Partial<IBusinessIdea>) => businessApi.createIdea(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.ideas(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

export const useUpdateIdea = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IBusinessIdea> }) =>
      businessApi.updateIdea(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: businessKeys.ideas(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.idea(workspaceId, variables.id) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

export const useDeleteIdea = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (id: string) => businessApi.deleteIdea(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.ideas(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

// Client Mutations
export const useCreateClient = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (data: Partial<IClient>) => businessApi.createClient(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.clients(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

export const useUpdateClient = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IClient> }) =>
      businessApi.updateClient(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: businessKeys.clients(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.client(workspaceId, variables.id) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

export const useDeleteClient = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (id: string) => businessApi.deleteClient(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.clients(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

// Meeting Mutations
export const useCreateMeeting = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (data: Partial<IMeeting>) => businessApi.createMeeting(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.meetings(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

export const useUpdateMeeting = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IMeeting> }) =>
      businessApi.updateMeeting(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: businessKeys.meetings(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.meeting(workspaceId, variables.id) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};

export const useDeleteMeeting = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (id: string) => businessApi.deleteMeeting(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.meetings(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard(workspaceId) });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics(workspaceId) });
    },
  });
};
