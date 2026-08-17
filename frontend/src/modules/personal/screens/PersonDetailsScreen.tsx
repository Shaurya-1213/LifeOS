import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { usePersonDetails, useDeletePerson } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { EntityContextPanel } from '@/shared/components/context/EntityContextPanel';

export function PersonDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const { data: person, isLoading, error, refetch } = usePersonDetails(id);
  const deleteMutation = useDeletePerson();

  const handleDelete = () => {
    Alert.alert('Delete Person', 'Are you sure you want to delete this profile?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try {
          await deleteMutation.mutateAsync(id);
          navigation.goBack();
        } catch (e) {
          Alert.alert('Error', 'Failed to delete person');
        }
      }}
    ]);
  };

  return (
    <RootLayout scrollable>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {person && (
          <View style={styles.container}>
            <EntityHeader 
              title={`${person.firstName} ${person.lastName}`} 
              subtitle={person.relationship} 
              onEdit={() => navigation.navigate('AddEditPerson', { id: person._id })}
              onDelete={handleDelete}
              isDeleting={deleteMutation.isPending}
            />
            
            <EntityField label="Gender" value={person.gender || ''} readonly />
            <EntityField label="Date of Birth" value={person.dateOfBirth ? new Date(person.dateOfBirth).toLocaleDateString() : ''} readonly />
            <EntityField label="Blood Group" value={person.bloodGroup || ''} readonly />
            <EntityField label="Email" value={person.email || ''} readonly />
            <EntityField label="Notes" value={person.notes || ''} readonly />

            <EntityContextPanel entityId={person._id} entityType="Person" domain="Personal" />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12, paddingBottom: 24 }
});
