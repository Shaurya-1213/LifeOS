import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useRecentlyViewedStore } from '@/core/history/RecentlyViewedStore';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { NavigationResolver } from '@/modules/search/navigation/NavigationResolver';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export function RecentlyViewedWidget() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const activeWorkspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  const items = useRecentlyViewedStore((s) => s.getRecentForWorkspace(activeWorkspaceId));

  if (items.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Recently Viewed</Text>
        <TouchableOpacity onPress={() => navigation.navigate('RecentlyViewedScreen')}>
          <Text style={[styles.viewAll, { color: theme.colors.primary }]}>View All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {items.slice(0, 10).map((item) => (
          <TouchableOpacity
            key={`rv-${item.entityType}-${item.entityId}`}
            style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
            onPress={() =>
              NavigationResolver.navigate(navigation, {
                entityType: item.entityType,
                entityId: item.entityId,
              })
            }
            activeOpacity={0.7}
          >
            <View style={[styles.badgeContainer, { backgroundColor: theme.colors.primary + '15' }]}>
              <Text style={[styles.badgeText, { color: theme.colors.primary }]}>{item.entityType}</Text>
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
