import React, { useState, useEffect } from 'react';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useMemory, useCreateMemory, useUpdateMemory } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MoodEnum, WeatherEnum } from '../types';

export function MemoryFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();

  const { data: memory } = useMemory(id);
  const createMutation = useCreateMemory();
  const updateMutation = useUpdateMemory();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString());
  const [visibility, setVisibility] = useState('Private');
  const [mood, setMood] = useState<MoodEnum>(MoodEnum.Neutral);

  useEffect(() => {
    if (memory) {
      setTitle(memory.title || '');
      setDescription(memory.description || '');
      setDate(memory.date || new Date().toISOString());
      setVisibility(memory.visibility || 'Private');
      setMood(memory.mood || MoodEnum.Neutral);
    }
  }, [memory]);

  const handleSubmit = async () => {
    if (!title) {
      return; // Basic validation
    }

    const payload = { title, description, date, visibility: visibility as any, mood, favorite: memory?.favorite || false };

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
      } else {
        await createMutation.mutateAsync(payload);
      }
      navigation.goBack();
    } catch (e) {
      // Error is handled by EntityForm
    }
  };

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  const error = createMutation.error || updateMutation.error;

  return (
    <RootLayout scrollable={false}>
      <EntityForm 
        onSubmit={handleSubmit} 
        isSubmitting={isSubmitting} 
        error={error} 
        submitLabel={isEditing ? 'Save Changes' : 'Create Memory'}
      >
        <EntityField label="Title" value={title} onChangeText={setTitle} placeholder="Sunset at the beach" />
        <EntityField label="Description" value={description} onChangeText={setDescription} placeholder="It was amazing..." multiline />
        <EntityField label="Visibility (Public, Private, Family)" value={visibility} onChangeText={setVisibility} placeholder="Private" />
      </EntityForm>
    </RootLayout>
  );
}
