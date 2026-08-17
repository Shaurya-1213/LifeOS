import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useReflections } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IReflection } from '../types';

export function ReflectionDashboardScreen() {
  const { theme } = useAppTheme();
  const { data: reflections, isLoading, isError, refetch, isRefetching } = useReflections();

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Personal Reflections</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {reflections?.length || 0} thoughtful entries
        </Text>
      </View>

      <EntityList
        data={reflections || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IReflection) => item._id}
        emptyTitle="No Reflections"
        emptySubtitle="Look back on key memories, milestones, and life learnings."
        renderItem={(item: IReflection) => (
          <EntityCard
            key={item._id}
            title={item.title}
            subtitle={item.content}
            icon="sparkles-outline"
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
