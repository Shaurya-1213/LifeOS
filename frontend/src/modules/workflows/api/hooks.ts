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

export function useWorkflow(id: string) {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['workflows', workspaceId, id],
    queryFn: () => WorkflowEndpoints.getWorkflow(id),
    enabled: !!id
  });
}

export function useWorkflowExecutions(status?: string) {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['workflows', workspaceId, 'executions', status],
    queryFn: () => WorkflowEndpoints.getExecutions(status)
  });
}

export function useWorkflowExecution(id: string) {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['workflows', workspaceId, 'executions', id],
    queryFn: () => WorkflowEndpoints.getExecution(id),
    enabled: !!id
  });
}

export function useWorkflowExecutionMetrics() {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['workflows', workspaceId, 'executions', 'metrics'],
    queryFn: () => WorkflowEndpoints.getExecutionMetrics()
  });
}

export function useDeadLetterExecutions() {
  const workspaceId = useActiveWorkspaceStore((state) => state.activeWorkspaceId);

  return useQuery({
    queryKey: ['workflows', workspaceId, 'executions', 'dead-letter'],
    queryFn: () => WorkflowEndpoints.getDeadLetterExecutions()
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
    mutationFn: ({ id, payload, variables }: { id: string; payload?: any; variables?: any }) =>
      WorkflowEndpoints.executeWorkflow(id, payload, variables),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workflows'] })
  });
}

export function useToggleWorkflow() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => WorkflowEndpoints.toggleWorkflow(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workflows'] })
  });
}

export function useApproveExecution() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => WorkflowEndpoints.approveExecution(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workflows'] })
  });
}

export function useRejectExecution() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason?: string }) => WorkflowEndpoints.rejectExecution(id, reason),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workflows'] })
  });
}

export function useRetryExecution() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => WorkflowEndpoints.retryExecution(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workflows'] })
  });
}

export function useRecoverExecution() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => WorkflowEndpoints.recoverExecution(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workflows'] })
  });
}
