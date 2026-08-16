import React, { useState, useEffect } from 'react';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useVehicle, useCreateVehicle, useUpdateVehicle } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { VehicleType, FuelType } from '../types';

export function VehicleFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();

  const { data: vehicle } = useVehicle(id);
  const createMutation = useCreateVehicle();
  const updateMutation = useUpdateVehicle();

  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleType>(VehicleType.Car);
  const [fuelType, setFuelType] = useState<FuelType>(FuelType.Petrol);

  useEffect(() => {
    if (vehicle) {
      setName(vehicle.name || '');
      setBrand(vehicle.brand || '');
      setModel(vehicle.model || '');
      setRegistrationNumber(vehicle.registrationNumber || '');
      setVehicleType(vehicle.vehicleType || VehicleType.Car);
      setFuelType(vehicle.fuelType || FuelType.Petrol);
    }
  }, [vehicle]);

  const handleSubmit = async () => {
    if (!brand || !model || !registrationNumber) {
      return;
    }

    const payload = { name, brand, model, registrationNumber, vehicleType, fuelType };

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
      } else {
        await createMutation.mutateAsync(payload);
      }
      navigation.goBack();
    } catch (e) {
      // Handled by form
    }
  };

  return (
    <RootLayout scrollable={false}>
      <EntityForm 
        onSubmit={handleSubmit} 
        isSubmitting={createMutation.isPending || updateMutation.isPending} 
        error={createMutation.error || updateMutation.error} 
        submitLabel={isEditing ? 'Save Changes' : 'Add Vehicle'}
      >
        <EntityField label="Brand" value={brand} onChangeText={setBrand} placeholder="Honda, Toyota..." />
        <EntityField label="Model" value={model} onChangeText={setModel} placeholder="Civic, Corolla..." />
        <EntityField label="Registration Number" value={registrationNumber} onChangeText={setRegistrationNumber} placeholder="ABC-1234" />
        <EntityField label="Vehicle Type (Car, Bike, etc)" value={vehicleType} onChangeText={(s) => setVehicleType(s as VehicleType)} placeholder="Car" />
        <EntityField label="Fuel Type (Petrol, Diesel, EV)" value={fuelType} onChangeText={(s) => setFuelType(s as FuelType)} placeholder="Petrol" />
      </EntityForm>
    </RootLayout>
  );
}
