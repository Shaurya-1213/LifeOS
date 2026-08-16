import React from 'react';
import { View, Alert } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useVehicle, useDeleteVehicle } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';

export function VehicleDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const { data: vehicle, isLoading, error, refetch } = useVehicle(id);
  const deleteMutation = useDeleteVehicle();

  const handleDelete = () => {
    Alert.alert('Delete Vehicle', 'Are you sure you want to delete this vehicle?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try {
          await deleteMutation.mutateAsync(id);
          navigation.goBack();
        } catch (e) {
          Alert.alert('Error', 'Failed to delete vehicle');
        }
      }}
    ]);
  };

  return (
    <RootLayout scrollable={false}>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {vehicle && (
          <View>
            <EntityHeader 
              title={`${vehicle.brand} ${vehicle.model}`} 
              subtitle={vehicle.registrationNumber} 
              onEdit={() => navigation.navigate('AddEditVehicle', { id: vehicle._id })}
              onDelete={handleDelete}
              isDeleting={deleteMutation.isPending}
            />
            
            <EntityField label="Vehicle Type" value={vehicle.vehicleType || ''} readonly />
            <EntityField label="Fuel Type" value={vehicle.fuelType || ''} readonly />
            <EntityField label="Variant" value={vehicle.variant || ''} readonly />
            <EntityField label="Year" value={vehicle.manufacturerYear?.toString() || ''} readonly />
            <EntityField label="Current Odometer" value={vehicle.currentOdometer?.toString() || ''} readonly />
            <EntityField label="Notes" value={vehicle.notes || ''} readonly />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}
