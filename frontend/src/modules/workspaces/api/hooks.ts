import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { WorkspaceEndpoints, CreateWorkspacePayload, UpdateWorkspacePayload } from './workspace.endpoints';

export function useWorkspaceMembers(workspaceId: string) {
  return useQuery({
    queryKey: ['workspace', 'members', workspaceId],
    queryFn: () => WorkspaceEndpoints.getMembers(workspaceId),
    enabled: !!workspaceId && workspaceId !== 'default',
    staleTime: 1000 * 60 * 5,
  });
}

export function useCreateWorkspace() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateWorkspacePayload) => WorkspaceEndpoints.createWorkspace(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workspaces'] });
    },
  });
}

export function useUpdateWorkspace(workspaceId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateWorkspacePayload) => WorkspaceEndpoints.updateWorkspace(workspaceId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workspaces'] });
      queryClient.invalidateQueries({ queryKey: ['workspace', 'members', workspaceId] });
    },
  });
}
