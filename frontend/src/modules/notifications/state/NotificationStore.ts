import { create } from 'zustand';

interface NotificationState {
  filter: 'Unread' | 'Read' | 'Today' | 'Upcoming' | 'Completed' | 'Dismissed';
  setFilter: (filter: 'Unread' | 'Read' | 'Today' | 'Upcoming' | 'Completed' | 'Dismissed') => void;
}

export const useNotificationStore = create<NotificationState>((set: any) => ({
  filter: 'Unread',
  setFilter: (filter: any) => set({ filter }),
}));
