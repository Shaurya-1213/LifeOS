import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useMemory, useDeleteMemory } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { EntityContextPanel } from '@/shared/components/context/EntityContextPanel';

import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

export function MemoryDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const { data: memory, isLoading, error, refetch } = useMemory(id);
  const deleteMutation = useDeleteMemory();
  const showToast = useToastStore((s) => s.showToast);

  const handleDelete = () => {
    Alert.alert('Delete Memory', 'Are you sure you want to delete this memory?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try {
          await deleteMutation.mutateAsync(id);
          showToast('Memory deleted successfully', 'success');
          navigation.goBack();
        } catch (e: any) {
          const msg = e?.response?.data?.message || 'Failed to delete memory';
          showToast(msg, 'error');
        }
      }}
    ]);
  };

  return (
    <RootLayout scrollable>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {memory && (
          <View style={styles.container}>
            <EntityHeader 
              title={memory.title} 
              subtitle={new Date(memory.date).toLocaleDateString()} 
              onEdit={() => navigation.navigate('AddEditMemory', { id: memory._id })}
              onDelete={handleDelete}
              isDeleting={deleteMutation.isPending}
            />
            
            <EntityField label="Description" value={memory.description || ''} readonly />
            <EntityField label="Mood" value={memory.mood || ''} readonly />
            <EntityField label="Weather" value={memory.weather || ''} readonly />
            <EntityField label="Tags" value={(memory.tags || []).join(', ')} readonly />
            <EntityField label="Visibility" value={memory.visibility || ''} readonly />

            <EntityContextPanel entityId={memory._id} entityType="Memory" domain="Memories" />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12, paddingBottom: 24 }
});
