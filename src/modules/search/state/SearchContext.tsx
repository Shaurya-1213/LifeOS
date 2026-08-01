import React, { createContext, useContext, useState } from 'react';
import { SearchResult, SearchSuggestion, RecentSearch } from '../types';

interface SearchState {
  query: string;
  results: SearchResult[];
  suggestions: SearchSuggestion[];
  recentSearches: RecentSearch[];
  isLoading: boolean;
  error: Error | null;
  setQuery: (query: string) => void;
  executeSearch: () => void;
  clearHistory: () => void;
}

const SearchContext = createContext<SearchState | null>(null);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const executeSearch = () => {
    // To be implemented
  };

  const clearHistory = () => {
    setRecentSearches([]);
  };

  return (
    <SearchContext.Provider value={{
      query, setQuery,
      results, suggestions, recentSearches,
      isLoading, error,
      executeSearch, clearHistory
    }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearchContext() {
  const context = useContext(SearchContext);
  if (!context) throw new Error('useSearchContext must be used within SearchProvider');
  return context;
}
