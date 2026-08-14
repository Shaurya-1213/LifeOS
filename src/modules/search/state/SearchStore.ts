import { create } from 'zustand';

interface SearchState {
  query: string;
  isSearchActive: boolean;
  filters: Record<string, any>;
  setQuery: (query: string) => void;
  setSearchActive: (active: boolean) => void;
  setFilter: (key: string, value: any) => void;
  clearFilters: () => void;
}

export const useSearchStore = create<SearchState>((set: any) => ({
  query: '',
  isSearchActive: false,
  filters: {},
  
  setQuery: (query) => set({ query }),
  setSearchActive: (isSearchActive: boolean) => set({ isSearchActive }),
  
  setFilter: (key: string, value: any) => set((state: any) => ({
    filters: { ...state.filters, [key]: value }
  })),
  
  clearFilters: () => set({ filters: {} }),
}));
