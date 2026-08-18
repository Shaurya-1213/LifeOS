import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useRecentlyViewedStore, RecentlyViewedItem } from '@/core/history/RecentlyViewedStore';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { NavigationResolver } from '@/modules/search/navigation/NavigationResolver';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export function RecentlyViewedScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const activeWorkspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  const items = useRecentlyViewedStore((s) => s.getRecentForWorkspace(activeWorkspaceId));
  const clearHistory = useRecentlyViewedStore((s) => s.clearWorkspaceHistory);

  const handlePress = (item: RecentlyViewedItem) => {
    NavigationResolver.navigate(navigation, {
      entityType: item.entityType,
      entityId: item.entityId,
    });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Recently Viewed</Text>
        {items.length > 0 && (
          <TouchableOpacity onPress={() => clearHistory(activeWorkspaceId)}>
            <Text style={[styles.clearText, { color: theme.colors.danger }]}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      {items.length === 0 ? (
        <View style={styles.centerContainer}>
          <Ionicons name="time-outline" size={48} color={theme.colors.text + '40'} />
          <Text style={[styles.emptyText, { color: theme.colors.text + '80', marginTop: 12 }]}>
            No recently viewed items in this workspace
          </Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => `${item.entityType}-${item.entityId}`}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.itemCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
              onPress={() => handlePress(item)}
              activeOpacity={0.7}
            >
              <View style={[styles.iconContainer, { backgroundColor: theme.colors.primary + '20' }]}>
                <Ionicons name="document-text-outline" size={20} color={theme.colors.primary} />
              </View>
              <View style={styles.itemInfo}>
                <Text style={[styles.domainBadge, { color: theme.colors.primary }]}>{item.entityType}</Text>
                <Text style={[styles.itemTitle, { color: theme.colors.text }]} numberOfLines={1}>
                  {item.title}
                </Text>
                {item.subtitle ? (
                  <Text style={[styles.itemSubtitle, { color: theme.colors.text + '70' }]} numberOfLines={1}>
                    {item.subtitle}
                  </Text>
                ) : null}
              </View>
              <Ionicons name="chevron-forward" size={18} color={theme.colors.text + '40'} />
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  clearText: {
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemInfo: {
    flex: 1,
  },
  domainBadge: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 1,
  },
  itemSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 15,
    fontWeight: '500',
    textAlign: 'center',
  },
});
