import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { useCollectionContext } from './CollectionProvider';
import { CollectionToolbar } from './CollectionToolbar';
import { useAppTheme } from '@/theme/ThemeProvider';

export function CollectionScreen({ renderItem, emptyText = 'No items found' }: { renderItem: ({ item }: { item: any }) => React.ReactElement | null, emptyText?: string }) {
  const { processedData, state } = useCollectionContext();
  const { theme } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <CollectionToolbar />
      {processedData.length === 0 && !state.isLoading ? (
        <View style={styles.center}>
          <Text style={{ color: theme.colors.text }}>{emptyText}</Text>
        </View>
      ) : (
        <FlatList<any>
          data={processedData}
          keyExtractor={(item, index) => item._id || String(index)}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 16 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
