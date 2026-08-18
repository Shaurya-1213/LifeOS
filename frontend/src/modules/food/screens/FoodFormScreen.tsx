import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { EntityForm, EntityField } from '@/shared/components/entity';
import { useFoodItem, useCreateFoodItem, useUpdateFoodItem } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { FoodCategory, FoodStatus, PriceRange } from '../types';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';
import { useUnsavedChanges } from '@/shared/hooks/useUnsavedChanges';

export function FoodFormScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const isEditing = !!id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const showToast = useToastStore((s) => s.showToast);

  const { data: food } = useFoodItem(id);
  const createMutation = useCreateFoodItem();
  const updateMutation = useUpdateFoodItem();

  const [name, setName] = useState('');
  const [category, setCategory] = useState<FoodCategory>(FoodCategory.Restaurant);
  const [status, setStatus] = useState<FoodStatus>(FoodStatus.Wishlist);
  const [priceRange, setPriceRange] = useState<string>('');
  const [rating, setRating] = useState('');
  const [favorite, setFavorite] = useState(false);
  const [vegetarian, setVegetarian] = useState(false);
  const [vegan, setVegan] = useState(false);
  const [containsEgg, setContainsEgg] = useState(false);
  const [spiceLevel, setSpiceLevel] = useState('');
  const [averagePrice, setAveragePrice] = useState('');
  const [tags, setTags] = useState('');
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');

  const initialValuesRef = useRef({
    name: '',
    category: FoodCategory.Restaurant,
    status: FoodStatus.Wishlist,
    notes: '',
  });

  const isDirty =
    name.trim() !== initialValuesRef.current.name ||
    category !== initialValuesRef.current.category ||
    status !== initialValuesRef.current.status ||
    notes.trim() !== initialValuesRef.current.notes;

  const isSubmitting = createMutation.isPending || updateMutation.isPending;
  useUnsavedChanges({ isDirty: isDirty && !isSubmitting });

  useEffect(() => {
    if (food) {
      setName(food.name || '');
      setCategory(food.category || FoodCategory.Restaurant);
      setStatus(food.status || FoodStatus.Wishlist);
      setPriceRange(food.priceRange || '');
      setRating(food.rating?.toString() || '');
      setFavorite(food.favorite || false);
      setVegetarian(food.vegetarian || false);
      setVegan(food.vegan || false);
      setContainsEgg(food.containsEgg || false);
      setSpiceLevel(food.spiceLevel || '');
      setAveragePrice(food.averagePrice?.toString() || '');
      setTags((food.tags || []).join(', '));
      setNotes(food.notes || '');
      initialValuesRef.current = {
        name: food.name || '',
        category: food.category || FoodCategory.Restaurant,
        status: food.status || FoodStatus.Wishlist,
        notes: food.notes || '',
      };
    }
  }, [food]);

  const handleSubmit = async () => {
    if (!name.trim()) {
      setValidationError('Food name is required');
      showToast('Food name is required', 'warning');
      return;
    }

    if (rating && (isNaN(parseFloat(rating)) || parseFloat(rating) < 0 || parseFloat(rating) > 10)) {
      setValidationError('Rating must be a number between 0 and 10');
      showToast('Rating must be between 0 and 10', 'warning');
      return;
    }

    if (averagePrice && (isNaN(parseFloat(averagePrice)) || parseFloat(averagePrice) < 0)) {
      setValidationError('Average price must be a positive number');
      showToast('Invalid average price', 'warning');
      return;
    }

    setValidationError('');

    const payload: any = {
      name: name.trim(),
      category,
      status,
      favorite,
      vegetarian,
      vegan,
      containsEgg,
    };
    if (priceRange) payload.priceRange = priceRange;
    if (rating) payload.rating = parseFloat(rating);
    if (spiceLevel) payload.spiceLevel = spiceLevel.trim();
    if (averagePrice) payload.averagePrice = parseFloat(averagePrice);
    if (tags.trim()) payload.tags = tags.split(',').map(t => t.trim()).filter(Boolean);
    if (notes.trim()) payload.notes = notes.trim();

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({ id, data: payload });
        showToast('Food item updated successfully', 'success');
      } else {
        await createMutation.mutateAsync(payload);
        showToast('Food item created successfully', 'success');
      }
      navigation.goBack();
    } catch (e: any) {
      const msg = e?.response?.data?.message || e?.message || 'Failed to save food item';
      setValidationError(msg);
      showToast(msg, 'error');
    }
  };

  const formError = validationError || (createMutation.error as any)?.message || (updateMutation.error as any)?.message;

  const CategoryOptions = Object.values(FoodCategory);
  const StatusOptions = Object.values(FoodStatus);
  const PriceOptions = ['', ...Object.values(PriceRange)];

  return (
    <RootLayout scrollable={false}>
      <EntityForm
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        error={formError}
        submitLabel={isEditing ? 'Save Changes' : 'Add Food'}
      >
        <EntityField
          label="Name *"
          value={name}
          onChangeText={setName}
          placeholder="Food name..."
          editable={!isSubmitting}
        />

        <View style={styles.pickerSection}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Category *</Text>
          <View style={styles.chipsRow}>
            {CategoryOptions.map(opt => (
              <TouchableOpacity
                key={opt}
                disabled={isSubmitting}
                style={[styles.chip, { borderColor: theme.colors.border }, category === opt && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }]}
                onPress={() => setCategory(opt)}
              >
                <Text style={{ color: category === opt ? '#FFF' : theme.colors.text, fontSize: 12 }}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.pickerSection}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Status</Text>
          <View style={styles.chipsRow}>
            {StatusOptions.map(opt => (
              <TouchableOpacity
                key={opt}
                disabled={isSubmitting}
                style={[styles.chip, { borderColor: theme.colors.border }, status === opt && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }]}
                onPress={() => setStatus(opt)}
              >
                <Text style={{ color: status === opt ? '#FFF' : theme.colors.text, fontSize: 12 }}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.pickerSection}>
          <Text style={[styles.label, { color: theme.colors.text }]}>Price Range</Text>
          <View style={styles.chipsRow}>
            {PriceOptions.map(opt => (
              <TouchableOpacity
                key={opt || 'none'}
                disabled={isSubmitting}
                style={[styles.chip, { borderColor: theme.colors.border }, priceRange === opt && { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary }]}
                onPress={() => setPriceRange(opt)}
              >
                <Text style={{ color: priceRange === opt ? '#FFF' : theme.colors.text, fontSize: 12 }}>{opt || 'None'}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <EntityField
          label="Rating (0-10)"
          value={rating}
          onChangeText={setRating}
          placeholder="0"
          keyboardType="numeric"
          editable={!isSubmitting}
        />
        <EntityField
          label="Spice Level"
          value={spiceLevel}
          onChangeText={setSpiceLevel}
          placeholder="Mild, Medium, Hot..."
          editable={!isSubmitting}
        />
        <EntityField
          label="Average Price"
          value={averagePrice}
          onChangeText={setAveragePrice}
          placeholder="0"
          keyboardType="numeric"
          editable={!isSubmitting}
        />

        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.colors.text }]}>Favorite</Text>
          <Switch value={favorite} onValueChange={setFavorite} disabled={isSubmitting} />
        </View>
        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.colors.text }]}>Vegetarian</Text>
          <Switch value={vegetarian} onValueChange={setVegetarian} disabled={isSubmitting} />
        </View>
        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.colors.text }]}>Vegan</Text>
          <Switch value={vegan} onValueChange={setVegan} disabled={isSubmitting} />
        </View>
        <View style={styles.switchRow}>
          <Text style={[styles.switchLabel, { color: theme.colors.text }]}>Contains Egg</Text>
          <Switch value={containsEgg} onValueChange={setContainsEgg} disabled={isSubmitting} />
        </View>

        <EntityField
          label="Tags (comma-separated)"
          value={tags}
          onChangeText={setTags}
          placeholder="Italian, Pizza, Date Night..."
          editable={!isSubmitting}
        />
        <EntityField
          label="Notes"
          value={notes}
          onChangeText={setNotes}
          placeholder="Your notes..."
          multiline
          editable={!isSubmitting}
        />
      </EntityForm>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  pickerSection: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: 'bold', marginBottom: 8, opacity: 0.8 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, borderWidth: 1, marginRight: 8, marginBottom: 8 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  switchLabel: { fontSize: 14, fontWeight: 'bold', opacity: 0.8 },
});
