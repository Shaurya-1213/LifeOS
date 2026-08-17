import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useRelationships } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IRelationship } from '../types';

export function RelationshipDashboardScreen() {
  const { theme } = useAppTheme();
  const { data: relationships, isLoading, isError, refetch, isRefetching } = useRelationships();

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Relationships & Partners</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {relationships?.length || 0} active connections
        </Text>
      </View>

      <EntityList
        data={relationships || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IRelationship) => item._id}
        emptyTitle="No Relationships Tracked"
        emptySubtitle="Keep track of anniversaries, milestones, gift ideas, and shared memories."
        renderItem={(item: IRelationship) => (
          <EntityCard
            key={item._id}
            title={item.partnerName || 'Special Connection'}
            subtitle={item.notes || (item.anniversaryDate ? `Anniversary: ${new Date(item.anniversaryDate).toLocaleDateString()}` : 'No date set')}
            icon="heart-outline"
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
