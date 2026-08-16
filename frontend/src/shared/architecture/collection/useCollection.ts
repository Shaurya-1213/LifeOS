import { useState, useMemo } from 'react';
import { CollectionState } from './CollectionEngine';

export function useCollection<T>(initialData: T[] = []) {
  const [state, setState] = useState<CollectionState<T>>({
    data: initialData,
    isLoading: false,
    error: null,
    searchQuery: '',
    sortBy: 'createdAt',
    sortDirection: 'desc',
    filters: {},
    page: 1,
    hasMore: false,
  });

  const setSearchQuery = (q: string) => setState(s => ({ ...s, searchQuery: q }));
  const setSort = (by: string, dir: 'asc' | 'desc') => setState(s => ({ ...s, sortBy: by, sortDirection: dir }));
  const setFilter = (key: string, val: any) => setState(s => ({ ...s, filters: { ...s.filters, [key]: val } }));

  // Dummy processor
  const processedData = useMemo(() => {
    let result = [...state.data];
    if (state.searchQuery) {
      result = result.filter(item => JSON.stringify(item).toLowerCase().includes(state.searchQuery.toLowerCase()));
    }
    return result;
  }, [state.data, state.searchQuery, state.filters, state.sortBy, state.sortDirection]);

  return {
    state,
    processedData,
    setSearchQuery,
    setSort,
    setFilter,
    refresh: () => {} // map to React Query refetch
  };
}
