import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useItineraries, useTrip } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IItinerary } from '../types';

export function ItineraryPlannerScreen({ route }: any) {
  const { tripId } = route.params || {};
  const { theme } = useAppTheme();
  const { data: trip } = useTrip(tripId);
  const { data: itineraries, isLoading, isError, refetch, isRefetching } = useItineraries(tripId);

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          {trip ? `${trip.title} Itinerary` : 'Itinerary Planner'}
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          Day-by-day travel schedule & activities
        </Text>
      </View>

      <EntityList
        data={itineraries || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IItinerary) => item._id}
        emptyTitle="No Itinerary Items Yet"
        emptySubtitle="Plan your daily itinerary, timing, and activities for this trip."
        renderItem={(item: IItinerary) => (
          <EntityCard
            key={item._id}
            title={`Day ${item.day}: ${item.title}`}
            subtitle={item.notes || (item.activities && item.activities.length > 0 ? item.activities.join(' • ') : 'No activities listed')}
            icon="time-outline"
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
