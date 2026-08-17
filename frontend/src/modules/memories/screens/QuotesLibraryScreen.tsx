import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useQuotes } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IQuote } from '../types';

export function QuotesLibraryScreen() {
  const { theme } = useAppTheme();
  const { data: quotes, isLoading, isError, refetch, isRefetching } = useQuotes();

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Quotes & Wisdom Library</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {quotes?.length || 0} inspiring quotes
        </Text>
      </View>

      <EntityList
        data={quotes || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IQuote) => item._id}
        emptyTitle="No Quotes Saved"
        emptySubtitle="Save inspiring quotes, life advice, and personal mantras."
        renderItem={(item: IQuote) => (
          <EntityCard
            key={item._id}
            title={`"${item.text}"`}
            subtitle={item.author ? `— ${item.author}${item.source ? ` (${item.source})` : ''}` : 'Unknown Author'}
            icon="chatbox-ellipses-outline"
          />
        )}
      />
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 16, paddingHorizontal: 4 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 4 }
});
