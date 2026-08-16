import React from 'react';
import { View, Alert } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useClient, useDeleteClient } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';

export function ClientDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const { data: client, isLoading, error, refetch } = useClient(id);
  const deleteMutation = useDeleteClient();

  const handleDelete = () => {
    Alert.alert('Delete Client', 'Are you sure you want to delete this client?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteMutation.mutateAsync(id);
            navigation.goBack();
          } catch (e) {
            Alert.alert('Error', 'Failed to delete client');
          }
        },
      },
    ]);
  };

  return (
    <RootLayout scrollable={false}>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {client && (
          <View>
            <EntityHeader
              title={`Client (${client.clientType})`}
              subtitle={client.status || 'Active'}
              onEdit={() => navigation.navigate('AddEditClient', { id: client._id })}
              onDelete={handleDelete}
              isDeleting={deleteMutation.isPending}
            />

            <EntityField label="Client Type" value={client.clientType} readonly />
            <EntityField label="Status" value={client.status || 'Active'} readonly />
            <EntityField label="Favorite" value={client.favorite ? 'Yes' : 'No'} readonly />
            <EntityField label="Notes" value={client.notes || ''} readonly />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}
