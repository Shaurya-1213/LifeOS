import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { usePlaces } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IPlace } from '../types';
import { useNavigation } from '@react-navigation/native';

export function PlaceSearchScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const { data: places, isLoading, isError, refetch, isRefetching } = usePlaces();

  const filteredPlaces = useMemo(() => {
    if (!places) return [];
    if (!searchQuery.trim()) return places;
    const q = searchQuery.toLowerCase();
    return places.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.city?.toLowerCase().includes(q) ||
      p.country?.toLowerCase().includes(q) ||
      p.type?.toLowerCase().includes(q)
    );
  }, [places, searchQuery]);

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Search Places</Text>
      </View>
      <View style={[styles.searchContainer, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <TextInput
          style={[styles.searchInput, { color: theme.colors.text }]}
          placeholder="Search by name, city, country, type..."
          placeholderTextColor={theme.colors.text + '80'}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <EntityList
        data={filteredPlaces}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IPlace) => item._id}
        emptyTitle="No Places Found"
        emptySubtitle="Try searching for a different destination."
        renderItem={(item: IPlace) => (
          <EntityCard
            key={item._id}
            title={item.name}
            subtitle={[item.city, item.country].filter(Boolean).join(', ') || item.type}
            icon="location-outline"
            onPress={() => navigation.navigate('PlaceDetails', { id: item._id })}
          />
        )}
      />
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 12, paddingHorizontal: 4 },
  title: { fontSize: 24, fontWeight: 'bold' },
  searchContainer: { marginBottom: 12, paddingHorizontal: 14, height: 44, borderRadius: 12, borderWidth: 1, justifyContent: 'center' },
  searchInput: { fontSize: 15 }
});
