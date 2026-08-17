import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useCreateFoodExperience } from '../api/hooks';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';

export function ExperienceFormScreen({ route }: any) {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const createMutation = useCreateFoodExperience();

  const [rating, setRating] = useState('5');
  const [notes, setNotes] = useState('');
  const [favoriteDish, setFavoriteDish] = useState('');

  const handleSubmit = async () => {
    await createMutation.mutateAsync({
      foodItem: route.params?.foodId || 'default',
      rating: Number(rating),
      notes: notes,
      visitDate: new Date().toISOString(),
      favorite: false,
      review: {
        rating: Number(rating),
        review: notes,
        favoriteDish: favoriteDish,
        wouldRecommend: true
      }
    });
    navigation.goBack();
  };

  return (
    <RootLayout scrollable>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Log Dining Experience</Text>
      </View>
      <EntityForm
        onSubmit={handleSubmit}
        isSubmitting={createMutation.isPending}
        submitLabel="Save Experience"
      >
        <EntityField label="Rating (1-5)" value={rating} onChangeText={setRating} />
        <EntityField label="Favorite Dish" value={favoriteDish} onChangeText={setFavoriteDish} />
        <EntityField label="Review / Notes" value={notes} onChangeText={setNotes} />
      </EntityForm>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 16, paddingHorizontal: 4 },
  title: { fontSize: 24, fontWeight: 'bold' }
});
