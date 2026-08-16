import React from 'react';
import { View, StyleSheet } from 'react-native';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useTrips } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation } from '@react-navigation/native';

export function TripListScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useTrips();
  const navigation = useNavigation<any>();

  return (
    <RootLayout scrollable={false}>
      <EntityList
        data={data}
        isLoading={isLoading}
        error={error}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={item => item._id}
        emptyTitle="No Trips Found"
        emptySubtitle="Plan your next adventure."
        emptyActionLabel="Add Trip"
        onEmptyAction={() => navigation.navigate('AddEditTrip')}
        renderItem={(trip) => (
          <EntityCard
            title={trip.title}
            subtitle={`${trip.status} • ${trip.startDate ? new Date(trip.startDate).toLocaleDateString() : 'Unscheduled'}`}
            icon="airplane-outline"
            onPress={() => navigation.navigate('TripDetails', { id: trip._id })}
          />
        )}
      />
    </RootLayout>
  );
}
