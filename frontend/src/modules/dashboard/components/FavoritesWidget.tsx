import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useFavorites } from '@/modules/favorites/api/hooks';
import { NavigationResolver } from '@/modules/search/navigation/NavigationResolver';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export function FavoritesWidget() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: favorites = [] } = useFavorites();

  if (favorites.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Ionicons name="star" size={18} color="#F59E0B" style={{ marginRight: 6 }} />
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Favorites</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('FavoritesScreen')}>
          <Text style={[styles.viewAll, { color: theme.colors.primary }]}>View All ({favorites.length})</Text>
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {favorites.slice(0, 10).map((item) => (
          <TouchableOpacity
            key={`fav-${item._id}`}
            style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
            onPress={() => {
              if (item.metadata?.navigation) {
                NavigationResolver.navigate(navigation, item.metadata.navigation);
              } else {
                NavigationResolver.navigate(navigation, {
                  entityType: item.entityType,
                  entityId: item.entityId,
                });
              }
            }}
            activeOpacity={0.7}
          >
            <View style={[styles.badgeContainer, { backgroundColor: '#F59E0B20' }]}>
              <Text style={[styles.badgeText, { color: '#F59E0B' }]}>{item.entityType}</Text>
            </View>
            <Text style={[styles.itemTitle, { color: theme.colors.text }]} numberOfLines={1}>
              {item.title}
            </Text>
            {item.subtitle ? (
              <Text style={[styles.itemSubtitle, { color: theme.colors.text + '70' }]} numberOfLines={1}>
                {item.subtitle}
              </Text>
            ) : null}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  viewAll: {
    fontSize: 13,
    fontWeight: '600',
  },
  scrollContent: {
    gap: 8,
  },
  card: {
    width: 140,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  badgeContainer: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 6,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  itemSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
});
