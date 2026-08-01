import { create } from 'zustand';

interface TimelineState {
  filter: any;
  setFilter: (filter: any) => void;
  clearFilter: () => void;
}

export const useTimelineStore = create<TimelineState>((set) => ({
  filter: {},
  setFilter: (filter) => set((state) => ({ filter: { ...state.filter, ...filter } })),
  clearFilter: () => set({ filter: {} })
}));
