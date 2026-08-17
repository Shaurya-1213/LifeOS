import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useAlbums } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IAlbum } from '../types';
import { useNavigation } from '@react-navigation/native';

export function AlbumListScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: albums, isLoading, isError, refetch, isRefetching } = useAlbums();

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Photo Albums</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {albums?.length || 0} curated collections
        </Text>
      </View>

      <EntityList
        data={albums || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IAlbum) => item._id}
        emptyTitle="No Albums Created"
        emptySubtitle="Organize your cherished moments and trips into photo albums."
        renderItem={(item: IAlbum) => (
          <EntityCard
            key={item._id}
            title={item.title}
            subtitle={item.description || (item.location ? `Location: ${item.location}` : `${item.attachments?.length || 0} photos`)}
            icon="images-outline"
            onPress={() => navigation.navigate('AlbumDetails', { id: item._id })}
          />
        )}
      />
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 16, paddingHorizontal: 4 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 4 }
});
