import React from 'react';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useMediaItems } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { IMediaItem } from '../types';

export function EntertainmentFavoritesScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useMediaItems();
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();

  const favoriteItems = (data || []).filter((item: IMediaItem) => item.favorite);

  return (
    <RootLayout scrollable={false}>
      <EntityList
        data={favoriteItems}
        isLoading={isLoading}
        error={error}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IMediaItem) => item._id}
        emptyTitle="No Favorites"
        emptySubtitle="Your favorite media will appear here."
        renderItem={(item: IMediaItem) => (
          <EntityCard
            title={item.title}
            subtitle={[item.mediaType, item.personalReview?.rating ? `★${item.personalReview.rating}` : ''].filter(Boolean).join(' · ')}
            icon="heart-outline"
            onPress={() => navigation.navigate('MediaDetails', { id: item._id })}
            rightElement={<Ionicons name="heart" size={20} color={theme.colors.primary} />}
          />
        )}
      />
    </RootLayout>
  );
}
