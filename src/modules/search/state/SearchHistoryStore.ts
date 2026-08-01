import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock storage for architecture setup
const mockStorage = {
  getItem: async () => null,
  setItem: async () => {},
  removeItem: async () => {}
};

interface SearchHistoryState {
  recentSearches: string[];
  addSearch: (query: string) => void;
  removeSearch: (query: string) => void;
  clearHistory: () => void;
}

export const useSearchHistoryStore = create<SearchHistoryState>()(
  persist(
    (set) => ({
      recentSearches: [],
      addSearch: (query) => set((state) => {
        const trimmed = query.trim();
        if (!trimmed) return state;
        const filtered = state.recentSearches.filter(q => q !== trimmed);
        return { recentSearches: [trimmed, ...filtered].slice(0, 10) }; // Keep top 10
      }),
      removeSearch: (query) => set((state) => ({
        recentSearches: state.recentSearches.filter(q => q !== query)
      })),
      clearHistory: () => set({ recentSearches: [] }),
    }),
    {
      name: 'lifeos-search-history',
      storage: createJSONStorage(() => mockStorage), // Use AsyncStorage in real implementation
    }
  )
);
