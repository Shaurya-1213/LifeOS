import React from 'react';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useVehicles } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation } from '@react-navigation/native';

export function VehicleListScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useVehicles();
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
        emptyTitle="No Vehicles"
        emptySubtitle="Add your cars, bikes, or other vehicles."
        emptyActionLabel="Add Vehicle"
        onEmptyAction={() => navigation.navigate('AddEditVehicle')}
        renderItem={(vehicle) => (
          <EntityCard
            title={`${vehicle.brand} ${vehicle.model} ${vehicle.variant || ''}`}
            subtitle={vehicle.registrationNumber}
            icon="car-outline"
            onPress={() => navigation.navigate('VehicleDetails', { id: vehicle._id })}
          />
        )}
      />
    </RootLayout>
  );
}
