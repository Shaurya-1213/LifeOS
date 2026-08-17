import React from 'react';
import { View, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useAlbum } from '../api/hooks';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';

export function AlbumDetailsScreen({ route }: any) {
  const { id } = route.params || {};
  const { theme } = useAppTheme();
  const { data: album, isLoading, isError, refetch } = useAlbum(id);

  return (
    <RootLayout scrollable>
      <EntityDetail isLoading={isLoading} error={isError} onRetry={refetch}>
        {album && (
          <View style={styles.container}>
            <EntityHeader
              title={album.title}
              subtitle={album.location || 'Photo Album'}
            />
            <EntityField label="Description" value={album.description || 'No description provided.'} readonly />
            <EntityField label="Location" value={album.location || 'Not specified'} readonly />
            <EntityField label="Date Range" value={[album.startDate, album.endDate].filter(Boolean).map(d => new Date(d!).toLocaleDateString()).join(' - ') || 'N/A'} readonly />
            <EntityField label="Favorite" value={album.favorite ? 'Yes' : 'No'} readonly />
            <EntityField label="Photos Count" value={`${album.attachments?.length || 0} photos`} readonly />
            <EntityField label="Tagged People" value={album.people && album.people.length > 0 ? album.people.join(', ') : 'None'} readonly />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12, paddingBottom: 24 }
});
