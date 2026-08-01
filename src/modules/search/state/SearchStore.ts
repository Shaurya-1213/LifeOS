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

export const useSearchStore = create<SearchState>((set) => ({
  query: '',
  isSearchActive: false,
  filters: {},
  
  setQuery: (query) => set({ query }),
  setSearchActive: (isSearchActive) => set({ isSearchActive }),
  
  setFilter: (key, value) => set((state) => ({
    filters: { ...state.filters, [key]: value }
  })),
  
  clearFilters: () => set({ filters: {} }),
}));
