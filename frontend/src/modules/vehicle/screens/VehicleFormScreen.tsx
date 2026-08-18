import React, { useState, useEffect, useRef } from 'react';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useVehicle, useCreateVehicle, useUpdateVehicle } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { VehicleType, FuelType } from '../types';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';
import { useUnsavedChanges } from '@/shared/hooks/useUnsavedChanges';

export function VehicleFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const showToast = useToastStore((s) => s.showToast);

  const { data: vehicle } = useVehicle(id);
  const createMutation = useCreateVehicle();
  const updateMutation = useUpdateVehicle();

  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleType>(VehicleType.Car);
  const [fuelType, setFuelType] = useState<FuelType>(FuelType.Petrol);
  const [validationError, setValidationError] = useState('');

  const initialValuesRef = useRef({
    name: '',
    brand: '',
    model: '',
    registrationNumber: '',
    vehicleType: VehicleType.Car,
    fuelType: FuelType.Petrol,
  });

  const isDirty =
    name.trim() !== initialValuesRef.current.name ||
    brand.trim() !== initialValuesRef.current.brand ||
    model.trim() !== initialValuesRef.current.model ||
    registrationNumber.trim() !== initialValuesRef.current.registrationNumber ||
    vehicleType !== initialValuesRef.current.vehicleType ||
    fuelType !== initialValuesRef.current.fuelType;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  useUnsavedChanges({ isDirty: isDirty && !isSubmitting });

  useEffect(() => {
    if (vehicle) {
      setName(vehicle.name || '');
      setBrand(vehicle.brand || '');
      setModel(vehicle.model || '');
      setRegistrationNumber(vehicle.registrationNumber || '');
      setVehicleType(vehicle.vehicleType || VehicleType.Car);
      setFuelType(vehicle.fuelType || FuelType.Petrol);
      initialValuesRef.current = {
        name: vehicle.name || '',
        brand: vehicle.brand || '',
        model: vehicle.model || '',
        registrationNumber: vehicle.registrationNumber || '',
        vehicleType: vehicle.vehicleType || VehicleType.Car,
        fuelType: vehicle.fuelType || FuelType.Petrol,
      };
    }
  }, [vehicle]);

  const handleSubmit = async () => {
    if (!brand.trim()) {
      setValidationError('Brand is required');
      showToast('Brand is required', 'warning');
      return;
    }
    if (!model.trim()) {
      setValidationError('Model is required');
      showToast('Model is required', 'warning');
      return;
    }
    if (!registrationNumber.trim()) {
      setValidationError('Registration number is required');
      showToast('Registration number is required', 'warning');
      return;
    }

    setValidationError('');

    const payload = {
      name: name.trim() || `${brand.trim()} ${model.trim()}`,
      brand: brand.trim(),
      model: model.trim(),
      registrationNumber: registrationNumber.trim().toUpperCase(),
      vehicleType,
      fuelType,
    };

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
        showToast('Vehicle updated successfully', 'success');
      } else {
        await createMutation.mutateAsync(payload);
        showToast('Vehicle added successfully', 'success');
      }
      navigation.goBack();
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Failed to save vehicle';
      setValidationError(msg);
      showToast(msg, 'error');
    }
  };

  const formError = validationError || (createMutation.error as any)?.message || (updateMutation.error as any)?.message;

  return (
    <RootLayout scrollable={false}>
      <EntityForm 
        onSubmit={handleSubmit} 
        isSubmitting={isSubmitting} 
        error={formError} 
        submitLabel={isEditing ? 'Save Changes' : 'Add Vehicle'}
      >
        <EntityField
          label="Vehicle Name / Nickname"
          value={name}
          onChangeText={setName}
          placeholder="e.g. Daily Commuter"
          editable={!isSubmitting}
        />
        <EntityField
          label="Brand"
          value={brand}
          onChangeText={setBrand}
          placeholder="Honda, Toyota..."
          editable={!isSubmitting}
        />
        <EntityField
          label="Model"
          value={model}
          onChangeText={setModel}
          placeholder="Civic, Corolla..."
          editable={!isSubmitting}
        />
        <EntityField
          label="Registration Number"
          value={registrationNumber}
          onChangeText={setRegistrationNumber}
          placeholder="ABC-1234"
          editable={!isSubmitting}
        />
        <EntityField
          label="Vehicle Type (Car, Bike, etc)"
          value={vehicleType}
          onChangeText={(s) => setVehicleType(s as VehicleType)}
          placeholder="Car"
          editable={!isSubmitting}
        />
        <EntityField
          label="Fuel Type (Petrol, Diesel, EV)"
          value={fuelType}
          onChangeText={(s) => setFuelType(s as FuelType)}
          placeholder="Petrol"
          editable={!isSubmitting}
        />
      </EntityForm>
    </RootLayout>
  );
}
