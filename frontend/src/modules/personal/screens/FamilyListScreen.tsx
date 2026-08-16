import React from 'react';
import { View } from 'react-native';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { usePersons } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation } from '@react-navigation/native';

export function FamilyListScreen() {
  const { data, isLoading, error, refetch, isRefetching } = usePersons();
  const navigation = useNavigation<any>();

  return (
    <RootLayout scrollable={false}>
      <EntityList
        data={data}
        isLoading={isLoading}
        error={error}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={item => item._id}
        emptyTitle="No Family Members"
        emptySubtitle="Add people to your personal circle."
        emptyActionLabel="Add Person"
        onEmptyAction={() => navigation.navigate('AddEditPerson')}
        renderItem={(person) => (
          <EntityCard
            title={`${person.firstName} ${person.lastName}`}
            subtitle={person.relationship || 'Unspecified Relationship'}
            icon="person-outline"
            onPress={() => navigation.navigate('PersonDetails', { id: person._id })}
          />
        )}
      />
    </RootLayout>
  );
}
