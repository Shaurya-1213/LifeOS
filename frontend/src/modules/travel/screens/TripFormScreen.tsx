import React, { useState, useEffect } from 'react';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { travelApi } from '../api/travel.endpoints';
import { travelKeys, useTrip } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import { TripStatus } from '../types';

export function TripFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const queryClient = useQueryClient();

  const { data: trip, isLoading: isFetching } = useTrip(id);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TripStatus>(TripStatus.Planning);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (trip) {
      setTitle(trip.title);
      setDescription(trip.description || '');
      setStatus(trip.status);
    }
  }, [trip]);

  const handleSubmit = async () => {
    if (!title) {
      setError('Title is required');
      return;
    }

    setIsSubmitting(true);
    setError('');

    const payload = { title, description, status };

    try {
      if (isEditing) {
        await travelApi.updateTrip(id, payload);
      } else {
        await travelApi.createTrip(payload);
      }
      queryClient.invalidateQueries({ queryKey: travelKeys.trips() });
      navigation.goBack();
    } catch (e: any) {
      setError(e.response?.data?.message || 'Failed to save trip');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <RootLayout scrollable={false}>
      <EntityForm 
        onSubmit={handleSubmit} 
        isSubmitting={isSubmitting} 
        error={error} 
        submitLabel={isEditing ? 'Save Changes' : 'Create Trip'}
      >
        <EntityField label="Title" value={title} onChangeText={setTitle} placeholder="e.g. Summer in Kyoto" />
        <EntityField label="Description" value={description} onChangeText={setDescription} placeholder="Detailed plan..." multiline />
        <EntityField label="Status (Planning, Upcoming, Ongoing, Completed, Cancelled)" value={status} onChangeText={(s) => setStatus(s as TripStatus)} placeholder="Planning" />
      </EntityForm>
    </RootLayout>
  );
}
