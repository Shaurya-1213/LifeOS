import React from 'react';
import { FlatList, View, Text, StyleSheet, RefreshControl } from 'react-native';
import { EntityLoadingState, EntityErrorState, EntityEmptyState } from './EntityStates';

interface EntityListProps<T> {
  data?: T[];
  isLoading?: boolean;
  error?: any;
  onRefresh?: () => void;
  isRefreshing?: boolean;
  renderItem: (item: T) => React.ReactElement;
  keyExtractor: (item: T) => string;
  emptyTitle?: string;
  emptySubtitle?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;
  ListHeaderComponent?: React.ReactElement;
}

export function EntityList<T>({
  data, isLoading, error, onRefresh, isRefreshing = false,
  renderItem, keyExtractor, emptyTitle, emptySubtitle,
  emptyActionLabel, onEmptyAction, ListHeaderComponent
}: EntityListProps<T>) {

  if (isLoading && !data?.length) {
    return <EntityLoadingState />;
  }

  if (error && !data?.length) {
    return <EntityErrorState error={error} onRetry={onRefresh} />;
  }

  return (
    <FlatList
      data={data || []}
      keyExtractor={keyExtractor}
      renderItem={({ item }) => renderItem(item)}
      contentContainerStyle={styles.content}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={
        !isLoading ? (
          <EntityEmptyState 
            title={emptyTitle} 
            subtitle={emptySubtitle} 
            actionLabel={emptyActionLabel}
            onAction={onEmptyAction}
          />
        ) : null
      }
      refreshControl={
        onRefresh ? <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} /> : undefined
      }
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, flexGrow: 1 }
});
