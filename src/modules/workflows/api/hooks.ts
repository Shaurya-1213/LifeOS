import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { WorkflowEndpoints } from './workflow.endpoints';

export function useWorkflows() {
  return useQuery({
    queryKey: ['workflows'],
    queryFn: () => WorkflowEndpoints.getWorkflows()
  });
}

export function useWorkflowExecutions() {
  return useQuery({
    queryKey: ['workflows', 'executions'],
    queryFn: () => WorkflowEndpoints.getExecutions()
  });
}

export function useWorkflowTemplates() {
  return useQuery({
    queryKey: ['workflows', 'templates'],
    queryFn: () => WorkflowEndpoints.getTemplates()
  });
}

export function useExecuteWorkflow() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string, payload: any }) => WorkflowEndpoints.executeWorkflow(id, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workflows', 'executions'] })
  });
}
