import React from 'react';
import { View } from 'react-native';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useMemories } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation } from '@react-navigation/native';

export function MemoryListScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useMemories();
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
        emptyTitle="No Memories Found"
        emptySubtitle="Capture your life's moments."
        emptyActionLabel="Add Memory"
        onEmptyAction={() => navigation.navigate('AddEditMemory')}
        renderItem={(memory) => (
          <EntityCard
            title={memory.title}
            subtitle={new Date(memory.date).toLocaleDateString()}
            icon="images-outline"
            onPress={() => navigation.navigate('MemoryDetails', { id: memory._id })}
          />
        )}
      />
    </RootLayout>
  );
}
