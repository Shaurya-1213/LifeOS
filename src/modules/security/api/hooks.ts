import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { securityEndpoints } from './security.endpoints';

export const useSecurityHealth = () => {
  return useQuery({
    queryKey: ['security', 'health'],
    queryFn: securityEndpoints.getHealth,
    refetchInterval: 60000 // Refetch every minute
  });
};

export const useSessions = () => {
  return useQuery({
    queryKey: ['security', 'sessions'],
    queryFn: securityEndpoints.getSessions
  });
};

export const useRevokeSession = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: securityEndpoints.revokeSession,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['security', 'sessions'] });
      queryClient.invalidateQueries({ queryKey: ['security', 'health'] });
    }
  });
};

export const useRevokeAllSessions = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: securityEndpoints.revokeAllSessions,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['security', 'sessions'] });
      queryClient.invalidateQueries({ queryKey: ['security', 'health'] });
    }
  });
};

export const useAuditLogs = () => {
  return useQuery({
    queryKey: ['security', 'audit'],
    queryFn: securityEndpoints.getAuditLogs
  });
};

export const useApiKeys = () => {
  return useQuery({
    queryKey: ['security', 'apiKeys'],
    queryFn: securityEndpoints.getApiKeys
  });
};

export const useCreateApiKey = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: securityEndpoints.createApiKey,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['security', 'apiKeys'] });
      queryClient.invalidateQueries({ queryKey: ['security', 'health'] });
    }
  });
};

export const useRevokeApiKey = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: securityEndpoints.revokeApiKey,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['security', 'apiKeys'] });
      queryClient.invalidateQueries({ queryKey: ['security', 'health'] });
    }
  });
};
