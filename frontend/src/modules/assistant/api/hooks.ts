import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AssistantEndpoints } from './assistant.endpoints';

export function useChat() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ prompt, conversationId }: { prompt: string; conversationId?: string }) => 
      AssistantEndpoints.chat(prompt, conversationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
    }
  });
}

export function useConversations() {
  return useQuery({
    queryKey: ['conversations'],
    queryFn: () => AssistantEndpoints.getConversations()
  });
}

export function useMessages(conversationId?: string) {
  return useQuery({
    queryKey: ['messages', conversationId],
    queryFn: () => (conversationId ? AssistantEndpoints.getMessages(conversationId) : Promise.resolve([])),
    enabled: Boolean(conversationId)
  });
}
