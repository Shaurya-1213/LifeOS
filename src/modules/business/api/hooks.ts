import { useQuery } from '@tanstack/react-query';
import { businessApi } from './business.endpoints';

export const businessKeys = {
  all: ['business'] as const,
  dashboard: () => [...businessKeys.all, 'dashboard'] as const,
  analytics: () => [...businessKeys.all, 'analytics'] as const,
  companies: () => [...businessKeys.all, 'companies'] as const,
  projects: () => [...businessKeys.all, 'projects'] as const,
  ideas: () => [...businessKeys.all, 'ideas'] as const,
  clients: () => [...businessKeys.all, 'clients'] as const,
  meetings: () => [...businessKeys.all, 'meetings'] as const,
};

export const useBusinessDashboard = () => useQuery({ queryKey: businessKeys.dashboard(), queryFn: businessApi.getDashboard });
export const useBusinessAnalytics = () => useQuery({ queryKey: businessKeys.analytics(), queryFn: businessApi.getAnalytics });
export const useCompanies = () => useQuery({ queryKey: businessKeys.companies(), queryFn: businessApi.getCompanies });
export const useProjects = () => useQuery({ queryKey: businessKeys.projects(), queryFn: businessApi.getProjects });
export const useIdeas = () => useQuery({ queryKey: businessKeys.ideas(), queryFn: businessApi.getIdeas });
export const useClients = () => useQuery({ queryKey: businessKeys.clients(), queryFn: businessApi.getClients });
export const useMeetings = () => useQuery({ queryKey: businessKeys.meetings(), queryFn: businessApi.getMeetings });
