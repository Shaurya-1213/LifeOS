import React, { useState, useEffect, useRef } from 'react';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useMemory, useCreateMemory, useUpdateMemory } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MoodEnum } from '../types';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';
import { useUnsavedChanges } from '@/shared/hooks/useUnsavedChanges';

export function MemoryFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const showToast = useToastStore((s) => s.showToast);

  const { data: memory } = useMemory(id);
  const createMutation = useCreateMemory();
  const updateMutation = useUpdateMemory();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString());
  const [visibility, setVisibility] = useState('Private');
  const [mood, setMood] = useState<MoodEnum>(MoodEnum.Neutral);
  const [validationError, setValidationError] = useState('');

  const initialValuesRef = useRef({
    title: '',
    description: '',
    visibility: 'Private',
  });

  const isDirty =
    title.trim() !== initialValuesRef.current.title ||
    description.trim() !== initialValuesRef.current.description ||
    visibility !== initialValuesRef.current.visibility;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  useUnsavedChanges({ isDirty: isDirty && !isSubmitting });

  useEffect(() => {
    if (memory) {
      setTitle(memory.title || '');
      setDescription(memory.description || '');
      setDate(memory.date || new Date().toISOString());
      setVisibility(memory.visibility || 'Private');
      setMood(memory.mood || MoodEnum.Neutral);
      initialValuesRef.current = {
        title: memory.title || '',
        description: memory.description || '',
        visibility: memory.visibility || 'Private',
      };
    }
  }, [memory]);

  const handleSubmit = async () => {
    if (!title.trim()) {
      setValidationError('Title is required and cannot be empty');
      showToast('Title is required', 'warning');
      return;
    }

    setValidationError('');

    const payload = {
      title: title.trim(),
      description: description.trim(),
      date,
      visibility: (visibility.trim() || 'Private') as any,
      mood,
      favorite: memory?.favorite || false,
    };

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
        showToast('Memory updated successfully', 'success');
      } else {
        await createMutation.mutateAsync(payload);
        showToast('Memory created successfully', 'success');
      }
      navigation.goBack();
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Failed to save memory';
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
        submitLabel={isEditing ? 'Save Changes' : 'Create Memory'}
      >
        <EntityField
          label="Title"
          value={title}
          onChangeText={setTitle}
          placeholder="Sunset at the beach"
          editable={!isSubmitting}
        />
        <EntityField
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="It was amazing..."
          multiline
          editable={!isSubmitting}
        />
        <EntityField
          label="Visibility (Public, Private, Family)"
          value={visibility}
          onChangeText={setVisibility}
          placeholder="Private"
          editable={!isSubmitting}
        />
      </EntityForm>
    </RootLayout>
  );
}
