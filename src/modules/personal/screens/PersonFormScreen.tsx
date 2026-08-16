import React, { useState, useEffect } from 'react';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { usePersonDetails, useCreatePerson, useUpdatePerson } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';

export function PersonFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();

  const { data: person } = usePersonDetails(id);
  const createMutation = useCreatePerson();
  const updateMutation = useUpdatePerson();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [gender, setGender] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');

  useEffect(() => {
    if (person) {
      setFirstName(person.firstName || '');
      setLastName(person.lastName || '');
      setRelationship(person.relationship || '');
      setGender(person.gender || '');
      setBloodGroup(person.bloodGroup || '');
    }
  }, [person]);

  const handleSubmit = async () => {
    if (!firstName || !lastName) {
      return; // Basic validation
    }

    const payload = { firstName, lastName, relationship, gender: gender as any, bloodGroup: bloodGroup as any };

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
        submitLabel={isEditing ? 'Save Changes' : 'Add Person'}
      >
        <EntityField label="First Name" value={firstName} onChangeText={setFirstName} placeholder="John" />
        <EntityField label="Last Name" value={lastName} onChangeText={setLastName} placeholder="Doe" />
        <EntityField label="Relationship" value={relationship} onChangeText={setRelationship} placeholder="Brother, Friend..." />
        <EntityField label="Gender" value={gender} onChangeText={setGender} placeholder="Male, Female, Other" />
        <EntityField label="Blood Group" value={bloodGroup} onChangeText={setBloodGroup} placeholder="O+, A-, etc." />
      </EntityForm>
    </RootLayout>
  );
}
