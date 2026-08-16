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
    (set: any) => ({
      recentSearches: [] as string[],
      addSearch: (query: string) => set((state: any) => {
        const trimmed = query.trim();
        if (!trimmed) return state;
        const filtered = state.recentSearches.filter((q: string) => q !== trimmed);
        return { recentSearches: [trimmed, ...filtered].slice(0, 10) }; // Keep top 10
      }),
      removeSearch: (query: string) => set((state: any) => ({
        recentSearches: state.recentSearches.filter((q: string) => q !== query)
      })),
      clearHistory: () => set({ recentSearches: [] as string[] }),
    }),
    {
      name: 'lifeos-search-history',
      storage: createJSONStorage(() => mockStorage), // Use AsyncStorage in real implementation
    }
  )
);
