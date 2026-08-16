import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useMediaItems } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { IMediaItem, MediaStatus } from '../types';

export function ContinueWatchingScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useMediaItems();
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();

  const watching = (data || []).filter((item: IMediaItem) => item.status === MediaStatus.Watching);
  const reading = (data || []).filter((item: IMediaItem) => item.status === MediaStatus.Reading);
  const listening = (data || []).filter((item: IMediaItem) => item.status === MediaStatus.Listening);
  const playing = (data || []).filter((item: IMediaItem) => item.status === MediaStatus.Playing);

  const allActive = [...watching, ...reading, ...listening, ...playing];

  const getProgressLabel = (item: IMediaItem) => {
    if (item.progress && item.progress.total > 0) {
      return `${item.progress.current}/${item.progress.total} (${item.progress.percentage}%)`;
    }
    return '';
  };

  const getStatusIcon = (status: string) => {
    const icons: Record<string, string> = {
      [MediaStatus.Watching]: 'tv-outline',
      [MediaStatus.Reading]: 'book-outline',
      [MediaStatus.Listening]: 'musical-notes-outline',
      [MediaStatus.Playing]: 'game-controller-outline',
    };
    return icons[status] || 'play-outline';
  };

  return (
    <RootLayout scrollable={false}>
      <EntityList
        data={allActive}
        isLoading={isLoading}
        error={error}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IMediaItem) => item._id}
        emptyTitle="Nothing In Progress"
        emptySubtitle="Items you're currently watching, reading, or listening to will appear here."
        renderItem={(item: IMediaItem) => (
          <EntityCard
            title={item.title}
            subtitle={[item.status, item.mediaType, getProgressLabel(item)].filter(Boolean).join(' · ')}
            icon={getStatusIcon(item.status) as any}
            onPress={() => navigation.navigate('MediaDetails', { id: item._id })}
          />
        )}
      />
    </RootLayout>
  );
}
