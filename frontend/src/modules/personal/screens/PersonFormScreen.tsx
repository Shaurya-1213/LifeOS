import React, { useState, useEffect, useRef } from 'react';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { usePersonDetails, useCreatePerson, useUpdatePerson } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';
import { useUnsavedChanges } from '@/shared/hooks/useUnsavedChanges';

export function PersonFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const showToast = useToastStore((s) => s.showToast);

  const { data: person } = usePersonDetails(id);
  const createMutation = useCreatePerson();
  const updateMutation = useUpdatePerson();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [gender, setGender] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [validationError, setValidationError] = useState('');

  const initialValuesRef = useRef({
    firstName: '',
    lastName: '',
    relationship: '',
    gender: '',
    bloodGroup: '',
  });

  const isDirty =
    firstName.trim() !== initialValuesRef.current.firstName ||
    lastName.trim() !== initialValuesRef.current.lastName ||
    relationship.trim() !== initialValuesRef.current.relationship ||
    gender.trim() !== initialValuesRef.current.gender ||
    bloodGroup.trim() !== initialValuesRef.current.bloodGroup;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  useUnsavedChanges({ isDirty: isDirty && !isSubmitting });

  useEffect(() => {
    if (person) {
      setFirstName(person.firstName || '');
      setLastName(person.lastName || '');
      setRelationship(person.relationship || '');
      setGender(person.gender || '');
      setBloodGroup(person.bloodGroup || '');
      initialValuesRef.current = {
        firstName: person.firstName || '',
        lastName: person.lastName || '',
        relationship: person.relationship || '',
        gender: person.gender || '',
        bloodGroup: person.bloodGroup || '',
      };
    }
  }, [person]);

  const handleSubmit = async () => {
    if (!firstName.trim()) {
      setValidationError('First name is required');
      showToast('First name is required', 'warning');
      return;
    }
    if (!lastName.trim()) {
      setValidationError('Last name is required');
      showToast('Last name is required', 'warning');
      return;
    }

    setValidationError('');

    const payload = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      relationship: relationship.trim() || undefined,
      gender: (gender.trim() || undefined) as any,
      bloodGroup: (bloodGroup.trim() || undefined) as any,
    };

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
        showToast('Person updated successfully', 'success');
      } else {
        await createMutation.mutateAsync(payload);
        showToast('Person added successfully', 'success');
      }
      navigation.goBack();
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Failed to save person';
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
        submitLabel={isEditing ? 'Save Changes' : 'Add Person'}
      >
        <EntityField
          label="First Name"
          value={firstName}
          onChangeText={setFirstName}
          placeholder="John"
          editable={!isSubmitting}
        />
        <EntityField
          label="Last Name"
          value={lastName}
          onChangeText={setLastName}
          placeholder="Doe"
          editable={!isSubmitting}
        />
        <EntityField
          label="Relationship"
          value={relationship}
          onChangeText={setRelationship}
          placeholder="Brother, Friend..."
          editable={!isSubmitting}
        />
        <EntityField
          label="Gender"
          value={gender}
          onChangeText={setGender}
          placeholder="Male, Female, Other"
          editable={!isSubmitting}
        />
        <EntityField
          label="Blood Group"
          value={bloodGroup}
          onChangeText={setBloodGroup}
          placeholder="O+, A-, etc."
          editable={!isSubmitting}
        />
      </EntityForm>
    </RootLayout>
  );
}
