import React, { useState, useMemo } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useMediaItems } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { IMediaItem } from '../types';

export function MediaLibraryScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useMediaItems();
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!data) return [];
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter((item: IMediaItem) =>
      item.title.toLowerCase().includes(q) ||
      item.mediaType.toLowerCase().includes(q) ||
      (item.studio || '').toLowerCase().includes(q) ||
      (item.tags || []).some(t => t.toLowerCase().includes(q))
    );
  }, [data, search]);

  const getProgressLabel = (item: IMediaItem) => {
    if (item.progress && item.progress.total > 0) {
      return `${item.progress.percentage}%`;
    }
    return '';
  };

  const getMediaIcon = (type: string) => {
    const icons: Record<string, string> = {
      Movie: 'film-outline',
      Series: 'tv-outline',
      Anime: 'sparkles-outline',
      Music: 'musical-notes-outline',
      Book: 'book-outline',
      Game: 'game-controller-outline',
      Podcast: 'mic-outline',
    };
    return icons[type] || 'play-outline';
  };

  return (
    <RootLayout scrollable={false}>
      <EntityList
        data={filtered}
        isLoading={isLoading}
        error={error}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IMediaItem) => item._id}
        emptyTitle="No Media"
        emptySubtitle="Start building your entertainment library."
        emptyActionLabel="Add Media"
        onEmptyAction={() => navigation.navigate('AddEditMedia')}
        ListHeaderComponent={
          <View style={styles.headerContainer}>
            <View style={[styles.searchBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
              <Ionicons name="search" size={20} color={theme.colors.text + '80'} />
              <TextInput
                style={[styles.searchInput, { color: theme.colors.text }]}
                placeholder="Search media..."
                placeholderTextColor={theme.colors.text + '80'}
                value={search}
                onChangeText={setSearch}
              />
              {search.length > 0 && (
                <TouchableOpacity onPress={() => setSearch('')}>
                  <Ionicons name="close-circle" size={20} color={theme.colors.text + '80'} />
                </TouchableOpacity>
              )}
            </View>
            <TouchableOpacity
              style={[styles.addButton, { backgroundColor: theme.colors.primary }]}
              onPress={() => navigation.navigate('AddEditMedia')}
            >
              <Ionicons name="add" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>
        }
        renderItem={(item: IMediaItem) => (
          <EntityCard
            title={item.title}
            subtitle={[item.mediaType, item.status, getProgressLabel(item), item.releaseYear?.toString()].filter(Boolean).join(' · ')}
            icon={getMediaIcon(item.mediaType) as any}
            onPress={() => navigation.navigate('MediaDetails', { id: item._id })}
            rightElement={
              item.favorite ? <Ionicons name="heart" size={20} color={theme.colors.primary} /> : undefined
            }
          />
        )}
      />
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  headerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  searchBox: { flex: 1, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, height: 44, marginRight: 12 },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 16, height: 44 },
  addButton: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
});
