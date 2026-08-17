import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { WorkflowEndpoints } from './workflow.endpoints';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export function useWorkflows() {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['workflows', workspaceId],
    queryFn: () => WorkflowEndpoints.getWorkflows()
  });
}

export function useWorkflowExecutions() {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['workflows', workspaceId, 'executions'],
    queryFn: () => WorkflowEndpoints.getExecutions()
  });
}

export function useWorkflowTemplates() {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['workflows', workspaceId, 'templates'],
    queryFn: () => WorkflowEndpoints.getTemplates()
  });
}

export function useExecuteWorkflow() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string, payload: any }) => WorkflowEndpoints.executeWorkflow(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workflows'] })
  });
}
