import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useGlobalSearch } from '../api/hooks';
import { useSearchStore } from '../state/SearchStore';
import { useSearchHistoryStore } from '../state/SearchHistoryStore';
import { SearchGroup } from '../../../shared/components/search/SearchGroup';
import { SearchFilterChip } from '../../../shared/components/search/SearchFilterChip';
import { EmptyState } from '../../../shared/components/search/EmptyState';
import { PreviewBottomSheet } from '../../../shared/components/search/PreviewBottomSheet';
import { useDebounce } from 'use-debounce';

const FILTERS = ['All', 'Favorites', 'People', 'Finance', 'Travel', 'Food', 'Vehicle', 'Documents', 'Business', 'Entertainment'];

export function SearchResultsScreen() {
  const { query, setQuery, setSearchActive } = useSearchStore();
  const { addSearch } = useSearchHistoryStore();
  
  // Debounce the query to prevent spamming the backend
  const [debouncedQuery] = useDebounce(query, 300);
  const [activeFilter, setActiveFilter] = useState('All');
  const [previewResult, setPreviewResult] = useState<any>(null);

  const { data, isLoading } = useGlobalSearch(debouncedQuery, {
    favoritesOnly: activeFilter === 'Favorites',
  });

  const resultsList = Array.isArray(data?.results) ? data.results : [];

  // Effect to track history when search succeeds
  React.useEffect(() => {
    if (resultsList.length > 0 && debouncedQuery.length > 2) {
      addSearch(debouncedQuery);
    }
  }, [resultsList, debouncedQuery]);

  const handleClear = () => {
    setQuery('');
    setSearchActive(false);
  };

  if (debouncedQuery && !isLoading && resultsList.length === 0) {
    return <EmptyState query={debouncedQuery} onClear={handleClear} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.filtersWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {FILTERS.map((f) => (
            <SearchFilterChip 
              key={f} 
              label={f} 
              selected={activeFilter === f} 
              onPress={() => setActiveFilter(f)} 
            />
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.results}>
        {resultsList.map((group: any, idx: number) => (
          <SearchGroup 
            key={group?.name || group?.id || `group_${idx}`} 
            name={group?.name || 'Results'} 
            results={Array.isArray(group?.results) ? group.results : (Array.isArray(group?.items) ? group.items : [])} 
            onPressPreview={setPreviewResult} 
          />
        ))}
      </ScrollView>

      {previewResult && (
        <PreviewBottomSheet 
          result={previewResult} 
          onClose={() => setPreviewResult(null)} 
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  filtersWrapper: { paddingVertical: 8 },
  filters: { paddingHorizontal: 16 },
  results: { padding: 16 },
});
