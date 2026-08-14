import { create } from 'zustand';

interface TimelineState {
  filter: any;
  setFilter: (filter: any) => void;
  clearFilter: () => void;
}

export const useTimelineStore = create<TimelineState>((set: any) => ({
  filter: {},
  setFilter: (filter: any) => set((state: any) => ({ filter: { ...state.filter, ...filter } })),
  clearFilter: () => set({ filter: {} })
}));
