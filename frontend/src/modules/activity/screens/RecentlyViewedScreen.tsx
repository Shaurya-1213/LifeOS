import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useRecentlyViewedStore, RecentlyViewedItem } from '@/core/history/RecentlyViewedStore';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { NavigationResolver } from '@/modules/search/navigation/NavigationResolver';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const EMPTY_ITEMS: RecentlyViewedItem[] = [];

export function RecentlyViewedScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const activeWorkspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  const historyByWorkspace = useRecentlyViewedStore((s) => s.historyByWorkspace);
  const clearHistory = useRecentlyViewedStore((s) => s.clearWorkspaceHistory);

  const items = useMemo(() => {
    const ws = activeWorkspaceId || 'default';
    return historyByWorkspace[ws] || EMPTY_ITEMS;
  }, [historyByWorkspace, activeWorkspaceId]);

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
          keyExtractor={(item) => `rv-screen-${item.entityType}-${item.entityId}-${item.viewedAt}`}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.itemCard,
                { backgroundColor: theme.colors.card, borderColor: theme.colors.border },
              ]}
              onPress={() => handlePress(item)}
              activeOpacity={0.7}
            >
              <View style={styles.itemLeft}>
                <View
                  style={[
                    styles.typeBadge,
                    { backgroundColor: theme.colors.primary + '15' },
                  ]}
                >
                  <Text style={[styles.typeText, { color: theme.colors.primary }]}>
                    {item.entityType}
                  </Text>
                </View>
                <View style={styles.itemMeta}>
                  <Text style={[styles.itemTitle, { color: theme.colors.text }]}>
                    {item.title}
                  </Text>
                  {item.subtitle ? (
                    <Text
                      style={[styles.itemSubtitle, { color: theme.colors.text + '70' }]}
                    >
                      {item.subtitle}
                    </Text>
                  ) : null}
                </View>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={theme.colors.text + '50'}
              />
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
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
  },
  clearText: {
    fontSize: 14,
    fontWeight: '600',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 15,
    textAlign: 'center',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    gap: 8,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  itemMeta: {
    flex: 1,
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
