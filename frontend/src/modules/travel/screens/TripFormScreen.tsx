import React, { useState, useEffect, useRef } from 'react';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { travelApi } from '../api/travel.endpoints';
import { travelKeys, useTrip } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import { TripStatus } from '../types';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';
import { useUnsavedChanges } from '@/shared/hooks/useUnsavedChanges';

export function TripFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  const showToast = useToastStore((s) => s.showToast);

  const { data: trip, isLoading: isFetching } = useTrip(id);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TripStatus>(TripStatus.Planning);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Dirty tracking for unsaved changes
  const initialValuesRef = useRef({ title: '', description: '', status: TripStatus.Planning });
  const isDirty =
    title.trim() !== initialValuesRef.current.title ||
    description.trim() !== initialValuesRef.current.description ||
    status !== initialValuesRef.current.status;

  useUnsavedChanges({ isDirty: isDirty && !isSubmitting });

  useEffect(() => {
    if (trip) {
      setTitle(trip.title);
      setDescription(trip.description || '');
      setStatus(trip.status);
      initialValuesRef.current = {
        title: trip.title,
        description: trip.description || '',
        status: trip.status,
      };
    }
  }, [trip]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError('Title is required and cannot be empty');
      showToast('Title is required', 'warning');
      return;
    }

    setIsSubmitting(true);
    setError('');

    const payload = {
      title: title.trim(),
      description: description.trim(),
      status,
    };

    try {
      if (isEditing) {
        await travelApi.updateTrip(id, payload);
        showToast('Trip updated successfully', 'success');
      } else {
        await travelApi.createTrip(payload);
        showToast('Trip created successfully', 'success');
      }
      queryClient.invalidateQueries({ queryKey: travelKeys.all(workspaceId) });
      navigation.goBack();
    } catch (e: any) {
      const msg = e.response?.data?.message || 'Failed to save trip';
      setError(msg);
      showToast(msg, 'error');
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
        <EntityField
          label="Title"
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. Summer in Kyoto"
          editable={!isSubmitting}
        />
        <EntityField
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="Detailed plan..."
          multiline
          editable={!isSubmitting}
        />
        <EntityField
          label="Status (Planning, Upcoming, Ongoing, Completed, Cancelled)"
          value={status}
          onChangeText={(s) => setStatus(s as TripStatus)}
          placeholder="Planning"
          editable={!isSubmitting}
        />
      </EntityForm>
    </RootLayout>
  );
}
