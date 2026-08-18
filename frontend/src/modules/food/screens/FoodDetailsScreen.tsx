import React from 'react';
import { View, Alert, Text, StyleSheet } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useFoodItem, useDeleteFoodItem } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { EntityContextPanel } from '@/shared/components/context/EntityContextPanel';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';

import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

export function FoodDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const { data: food, isLoading, error, refetch } = useFoodItem(id);
  const deleteMutation = useDeleteFoodItem();
  const showToast = useToastStore((s) => s.showToast);

  const handleDelete = () => {
    Alert.alert('Delete Food', 'Are you sure you want to delete this food item?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try {
          await deleteMutation.mutateAsync(id);
          showToast('Food item deleted successfully', 'success');
          navigation.goBack();
        } catch (e: any) {
          const msg = e?.response?.data?.message || 'Failed to delete food item';
          showToast(msg, 'error');
        }
      }}
    ]);
  };

  const getDietaryInfo = () => {
    if (!food) return '';
    const parts = [];
    if (food.vegetarian) parts.push('Vegetarian');
    if (food.vegan) parts.push('Vegan');
    if (food.containsEgg) parts.push('Contains Egg');
    return parts.join(', ') || 'Not specified';
  };

  return (
    <RootLayout scrollable={false}>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {food && (
          <View>
            <EntityHeader
              title={food.name}
              subtitle={[food.category, food.status].filter(Boolean).join(' · ')}
              onEdit={() => navigation.navigate('AddEditFood', { id: food._id })}
              onDelete={handleDelete}
              isDeleting={deleteMutation.isPending}
            />

            <EntityField label="Category" value={food.category} readonly />
            <EntityField label="Status" value={food.status} readonly />
            <EntityField label="Price Range" value={food.priceRange || ''} readonly />
            <EntityField label="Rating" value={food.rating?.toString() || ''} readonly />
            <EntityField label="Favorite" value={food.favorite ? 'Yes' : 'No'} readonly />
            <EntityField label="Dietary Info" value={getDietaryInfo()} readonly />
            <EntityField label="Spice Level" value={food.spiceLevel || ''} readonly />
            <EntityField label="Average Price" value={food.averagePrice ? `₹${food.averagePrice}` : ''} readonly />

            {food.review && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Review</Text>
                <EntityField label="Rating" value={food.review.rating?.toString() || ''} readonly />
                <EntityField label="Review" value={food.review.review || ''} readonly />
                <EntityField label="Favorite Dish" value={food.review.favoriteDish || ''} readonly />
                <EntityField label="Would Recommend" value={food.review.wouldRecommend ? 'Yes' : 'No'} readonly />
              </View>
            )}

            {food.favoriteDishes && food.favoriteDishes.length > 0 && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Favorite Dishes</Text>
                {food.favoriteDishes.map((dish, i) => (
                  <View key={i} style={[styles.chipRow, { borderColor: theme.colors.border }]}>
                    <Text style={[styles.chipText, { color: theme.colors.text }]}>{dish.name}</Text>
                    {dish.rating !== undefined && (
                      <Text style={[styles.chipMeta, { color: theme.colors.text }]}>★{dish.rating}</Text>
                    )}
                  </View>
                ))}
              </View>
            )}

            {food.visitHistory && food.visitHistory.length > 0 && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Visit History</Text>
                {food.visitHistory.map((visit, i) => (
                  <View key={i} style={[styles.visitCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
                    <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>
                      {new Date(visit.visitDate).toLocaleDateString()}
                    </Text>
                    {visit.rating !== undefined && (
                      <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>★{visit.rating}</Text>
                    )}
                    {visit.notes && (
                      <Text style={{ color: theme.colors.text + '80', fontSize: 12, marginTop: 4 }}>{visit.notes}</Text>
                    )}
                  </View>
                ))}
              </View>
            )}

            {food.tags && food.tags.length > 0 && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Tags</Text>
                <View style={styles.tagsRow}>
                  {food.tags.map((tag, i) => (
                    <View key={i} style={[styles.tag, { backgroundColor: theme.colors.primary + '20' }]}>
                      <Text style={{ color: theme.colors.primary, fontSize: 12 }}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            <EntityField label="Notes" value={food.notes || ''} readonly />

            {food.aiMetadata?.summary && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>AI Insights</Text>
                <EntityField label="Summary" value={food.aiMetadata.summary} readonly />
                {food.aiMetadata.recommendations && food.aiMetadata.recommendations.length > 0 && (
                  <EntityField label="Recommendations" value={food.aiMetadata.recommendations.join(', ')} readonly />
                )}
              </View>
            )}

            <EntityContextPanel entityId={food._id} entityType="Food" />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  chipRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, borderBottomWidth: 1, alignItems: 'center' },
  chipText: { fontSize: 14 },
  chipMeta: { fontSize: 12, opacity: 0.7 },
  visitCard: { padding: 12, borderRadius: 8, borderWidth: 1, marginBottom: 8 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, marginRight: 8, marginBottom: 8 },
});
