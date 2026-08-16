import React from 'react';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useFoodItems } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { IFoodItem } from '../types';

export function FavoritesScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useFoodItems();
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();

  const favoriteItems = (data || []).filter((item: IFoodItem) => item.favorite);

  return (
    <RootLayout scrollable={false}>
      <EntityList
        data={favoriteItems}
        isLoading={isLoading}
        error={error}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IFoodItem) => item._id}
        emptyTitle="No Favorites"
        emptySubtitle="Your favorite food items will appear here."
        renderItem={(item: IFoodItem) => (
          <EntityCard
            title={item.name}
            subtitle={[item.category, item.rating ? `★${item.rating}` : ''].filter(Boolean).join(' · ')}
            icon="heart-outline"
            onPress={() => navigation.navigate('FoodDetails', { id: item._id })}
            rightElement={<Ionicons name="heart" size={20} color={theme.colors.primary} />}
          />
        )}
      />
    </RootLayout>
  );
}
