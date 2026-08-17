import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useVisitedPlaces } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IVisitedPlace } from '../types';

export function VisitedPlacesScreen() {
  const { theme } = useAppTheme();
  const { data: visitedPlaces, isLoading, isError, refetch, isRefetching } = useVisitedPlaces();

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Visited Places</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {visitedPlaces?.length || 0} locations explored
        </Text>
      </View>

      <EntityList
        data={visitedPlaces || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IVisitedPlace) => item._id}
        emptyTitle="No Visited Places Yet"
        emptySubtitle="Track the places, cities, and countries you've traveled to."
        renderItem={(item: IVisitedPlace) => (
          <EntityCard
            key={item._id}
            title={item.place}
            subtitle={item.review || `Visited on ${item.visitDate ? new Date(item.visitDate).toLocaleDateString() : 'Recorded Date'}`}
            icon="compass-outline"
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
