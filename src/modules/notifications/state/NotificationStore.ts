import { create } from 'zustand';

interface NotificationState {
  filter: 'Unread' | 'Read' | 'Today' | 'Upcoming' | 'Completed' | 'Dismissed';
  setFilter: (filter: 'Unread' | 'Read' | 'Today' | 'Upcoming' | 'Completed' | 'Dismissed') => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  filter: 'Unread',
  setFilter: (filter) => set({ filter }),
}));
