import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { businessApi } from './business.endpoints';
import { ICompany, IProject, IBusinessIdea, IClient, IMeeting } from '../types';

export const businessKeys = {
  all: ['business'] as const,
  dashboard: () => [...businessKeys.all, 'dashboard'] as const,
  analytics: () => [...businessKeys.all, 'analytics'] as const,
  companies: () => [...businessKeys.all, 'companies'] as const,
  company: (id: string) => [...businessKeys.all, 'companies', id] as const,
  projects: () => [...businessKeys.all, 'projects'] as const,
  project: (id: string) => [...businessKeys.all, 'projects', id] as const,
  ideas: () => [...businessKeys.all, 'ideas'] as const,
  idea: (id: string) => [...businessKeys.all, 'ideas', id] as const,
  clients: () => [...businessKeys.all, 'clients'] as const,
  client: (id: string) => [...businessKeys.all, 'clients', id] as const,
  meetings: () => [...businessKeys.all, 'meetings'] as const,
  meeting: (id: string) => [...businessKeys.all, 'meetings', id] as const,
};

// Queries
export const useBusinessDashboard = () =>
  useQuery({ queryKey: businessKeys.dashboard(), queryFn: businessApi.getDashboard });

export const useBusinessAnalytics = () =>
  useQuery({ queryKey: businessKeys.analytics(), queryFn: businessApi.getAnalytics });

export const useCompanies = () =>
  useQuery({ queryKey: businessKeys.companies(), queryFn: businessApi.getCompanies });

export const useCompany = (id: string) =>
  useQuery({
    queryKey: businessKeys.company(id),
    queryFn: () => businessApi.getCompanyById(id),
    enabled: !!id,
  });

export const useProjects = () =>
  useQuery({ queryKey: businessKeys.projects(), queryFn: businessApi.getProjects });

export const useProject = (id: string) =>
  useQuery({
    queryKey: businessKeys.project(id),
    queryFn: () => businessApi.getProjectById(id),
    enabled: !!id,
  });

export const useIdeas = () =>
  useQuery({ queryKey: businessKeys.ideas(), queryFn: businessApi.getIdeas });

export const useIdea = (id: string) =>
  useQuery({
    queryKey: businessKeys.idea(id),
    queryFn: () => businessApi.getIdeaById(id),
    enabled: !!id,
  });

export const useClients = () =>
  useQuery({ queryKey: businessKeys.clients(), queryFn: businessApi.getClients });

export const useClient = (id: string) =>
  useQuery({
    queryKey: businessKeys.client(id),
    queryFn: () => businessApi.getClientById(id),
    enabled: !!id,
  });

export const useMeetings = () =>
  useQuery({ queryKey: businessKeys.meetings(), queryFn: businessApi.getMeetings });

export const useMeeting = (id: string) =>
  useQuery({
    queryKey: businessKeys.meeting(id),
    queryFn: () => businessApi.getMeetingById(id),
    enabled: !!id,
  });

// Company Mutations
export const useCreateCompany = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<ICompany>) => businessApi.createCompany(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.companies() });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

export const useUpdateCompany = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ICompany> }) =>
      businessApi.updateCompany(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: businessKeys.companies() });
      queryClient.invalidateQueries({ queryKey: businessKeys.company(variables.id) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

export const useDeleteCompany = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => businessApi.deleteCompany(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.companies() });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

// Project Mutations
export const useCreateProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IProject>) => businessApi.createProject(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.projects() });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

export const useUpdateProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IProject> }) =>
      businessApi.updateProject(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: businessKeys.projects() });
      queryClient.invalidateQueries({ queryKey: businessKeys.project(variables.id) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

export const useDeleteProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => businessApi.deleteProject(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.projects() });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

// Idea Mutations
export const useCreateIdea = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IBusinessIdea>) => businessApi.createIdea(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.ideas() });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

export const useUpdateIdea = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IBusinessIdea> }) =>
      businessApi.updateIdea(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: businessKeys.ideas() });
      queryClient.invalidateQueries({ queryKey: businessKeys.idea(variables.id) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

export const useDeleteIdea = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => businessApi.deleteIdea(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.ideas() });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

// Client Mutations
export const useCreateClient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IClient>) => businessApi.createClient(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.clients() });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

export const useUpdateClient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IClient> }) =>
      businessApi.updateClient(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: businessKeys.clients() });
      queryClient.invalidateQueries({ queryKey: businessKeys.client(variables.id) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

export const useDeleteClient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => businessApi.deleteClient(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.clients() });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

// Meeting Mutations
export const useCreateMeeting = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IMeeting>) => businessApi.createMeeting(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.meetings() });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

export const useUpdateMeeting = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IMeeting> }) =>
      businessApi.updateMeeting(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: businessKeys.meetings() });
      queryClient.invalidateQueries({ queryKey: businessKeys.meeting(variables.id) });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};

export const useDeleteMeeting = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => businessApi.deleteMeeting(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: businessKeys.meetings() });
      queryClient.invalidateQueries({ queryKey: businessKeys.dashboard() });
      queryClient.invalidateQueries({ queryKey: businessKeys.analytics() });
    },
  });
};
