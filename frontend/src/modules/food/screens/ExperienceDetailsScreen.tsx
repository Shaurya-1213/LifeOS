import React from 'react';
import { View, Alert } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useFoodExperience, useDeleteFoodExperience } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';

export function ExperienceDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const { data: experience, isLoading, error, refetch } = useFoodExperience(id);
  const deleteMutation = useDeleteFoodExperience();

  const handleDelete = () => {
    Alert.alert('Delete Experience', 'Are you sure you want to delete this food experience?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try {
          await deleteMutation.mutateAsync(id);
          navigation.goBack();
        } catch (e) {
          Alert.alert('Error', 'Failed to delete experience');
        }
      }}
    ]);
  };

  return (
    <RootLayout scrollable={false}>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {experience && (
          <View>
            <EntityHeader
              title="Food Experience"
              subtitle={new Date(experience.visitDate).toLocaleDateString()}
              onEdit={() => navigation.navigate('AddEditExperience', { id: experience._id })}
              onDelete={handleDelete}
              isDeleting={deleteMutation.isPending}
            />

            <EntityField label="Food Item" value={typeof experience.foodItem === 'string' ? experience.foodItem : ''} readonly />
            <EntityField label="Visit Date" value={new Date(experience.visitDate).toLocaleDateString()} readonly />
            <EntityField label="Rating" value={experience.rating?.toString() || ''} readonly />
            <EntityField label="Favorite" value={experience.favorite ? 'Yes' : 'No'} readonly />

            {experience.review && (
              <View>
                <EntityField label="Review Rating" value={experience.review.rating?.toString() || ''} readonly />
                <EntityField label="Review" value={experience.review.review || ''} readonly />
                <EntityField label="Favorite Dish" value={experience.review.favoriteDish || ''} readonly />
                <EntityField label="Would Recommend" value={experience.review.wouldRecommend ? 'Yes' : 'No'} readonly />
              </View>
            )}

            <EntityField label="People" value={experience.people ? `${experience.people.length} people` : 'None'} readonly />
            <EntityField label="Notes" value={experience.notes || ''} readonly />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}
