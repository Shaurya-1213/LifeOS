import { create } from 'zustand';

interface AssistantState {
  isChatOpen: boolean;
  activeConversationId: string | null;
  toggleChat: () => void;
  openChat: (conversationId?: string) => void;
  closeChat: () => void;
}

export const useAssistantStore = create<AssistantState>((set: any) => ({
  isChatOpen: false,
  activeConversationId: null,
  toggleChat: () => set((state: any) => ({ isChatOpen: !state.isChatOpen })),
  openChat: (conversationId) => set({ isChatOpen: true, activeConversationId: conversationId || null }),
  closeChat: () => set({ isChatOpen: false })
}));
