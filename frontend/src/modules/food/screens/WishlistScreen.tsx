import React from 'react';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useFoodItems } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { IFoodItem, FoodStatus } from '../types';

export function WishlistScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useFoodItems();
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();

  const wishlistItems = (data || []).filter((item: IFoodItem) => item.status === FoodStatus.Wishlist);

  return (
    <RootLayout scrollable={false}>
      <EntityList
        data={wishlistItems}
        isLoading={isLoading}
        error={error}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IFoodItem) => item._id}
        emptyTitle="Wishlist Empty"
        emptySubtitle="Items you want to try will appear here."
        emptyActionLabel="Add Food"
        onEmptyAction={() => navigation.navigate('AddEditFood')}
        renderItem={(item: IFoodItem) => (
          <EntityCard
            title={item.name}
            subtitle={[item.category, item.priceRange].filter(Boolean).join(' · ')}
            icon="bookmark-outline"
            onPress={() => navigation.navigate('FoodDetails', { id: item._id })}
          />
        )}
      />
    </RootLayout>
  );
}
