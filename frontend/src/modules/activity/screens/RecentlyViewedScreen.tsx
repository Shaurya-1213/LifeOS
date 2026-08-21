import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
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
  const insets = useSafeAreaInsets();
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

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      const rootNav = navigation.getParent() || navigation;
      try {
        rootNav.navigate('HomeTab');
      } catch {
        navigation.navigate('HomeTab');
      }
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />

      <View style={[styles.header, { paddingTop: Math.max(insets.top, 12) }]}>
        <View style={styles.titleWrapper}>
          <Text style={[styles.title, { color: theme.colors.text }]}>Recently Viewed</Text>
        </View>

        <View style={styles.headerActions}>
          {items.length > 0 && (
            <TouchableOpacity
              onPress={() => clearHistory(activeWorkspaceId)}
              style={styles.clearBtn}
            >
              <Text style={[styles.clearText, { color: theme.colors.danger }]}>Clear</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.backBtn}
            onPress={handleBack}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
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
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: Math.max(insets.bottom + 120, 150) },
          ]}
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
    paddingBottom: 16,
  },
  titleWrapper: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  clearBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },
  clearText: {
    fontSize: 13,
    fontWeight: '600',
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    justifyContent: 'center',
    alignItems: 'center',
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
    gap: 8,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 14,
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
