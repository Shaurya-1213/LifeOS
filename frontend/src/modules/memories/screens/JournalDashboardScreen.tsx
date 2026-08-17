import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useJournals } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IJournal } from '../types';

export function JournalDashboardScreen() {
  const { theme } = useAppTheme();
  const { data: journals, isLoading, isError, refetch, isRefetching } = useJournals();

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Daily Journals</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {journals?.length || 0} personal entries
        </Text>
      </View>

      <EntityList
        data={journals || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IJournal) => item._id}
        emptyTitle="No Journal Entries"
        emptySubtitle="Capture your thoughts, reflections, and daily gratitude."
        renderItem={(item: IJournal) => (
          <EntityCard
            key={item._id}
            title={item.title}
            subtitle={item.content}
            icon="journal-outline"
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
