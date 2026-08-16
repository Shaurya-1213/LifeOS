import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useTrip, travelKeys } from '../api/hooks';
import { travelApi } from '../api/travel.endpoints';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';

export function TripDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const queryClient = useQueryClient();
  const { data: trip, isLoading, error, refetch } = useTrip(id);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const handleDelete = () => {
    Alert.alert('Delete Trip', 'Are you sure you want to delete this trip?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        setIsDeleting(true);
        try {
          await travelApi.deleteTrip(id);
          queryClient.invalidateQueries({ queryKey: travelKeys.trips() });
          navigation.goBack();
        } catch (e) {
          Alert.alert('Error', 'Failed to delete trip');
          setIsDeleting(false);
        }
      }}
    ]);
  };

  return (
    <RootLayout scrollable={false}>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {trip && (
          <View>
            <EntityHeader 
              title={trip.title} 
              subtitle={trip.status} 
              onEdit={() => navigation.navigate('AddEditTrip', { id: trip._id })}
              onDelete={handleDelete}
              isDeleting={isDeleting}
            />
            
            <EntityField label="Description" value={trip.description || ''} readonly />
            <EntityField label="Start Date" value={trip.startDate ? new Date(trip.startDate).toLocaleDateString() : ''} readonly />
            <EntityField label="End Date" value={trip.endDate ? new Date(trip.endDate).toLocaleDateString() : ''} readonly />
            <EntityField label="Estimated Budget" value={trip.estimatedBudget ? `${trip.estimatedBudget} ${trip.currency || 'USD'}` : ''} readonly />
            <EntityField label="Actual Expense" value={trip.actualExpense ? `${trip.actualExpense} ${trip.currency || 'USD'}` : ''} readonly />
            <EntityField label="Notes" value={trip.notes || ''} readonly />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}
