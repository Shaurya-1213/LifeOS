import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Platform,
} from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useRecentlyDeletedItems, useRestoreEntity, usePermanentDeleteEntity } from '../api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

export function RecentlyDeletedScreen() {
  const { theme } = useAppTheme();
  const { data: items = [], isLoading, refetch, isRefetching } = useRecentlyDeletedItems();
  const restoreMutation = useRestoreEntity();
  const permanentDeleteMutation = usePermanentDeleteEntity();
  const showToast = useToastStore((s: any) => s.showToast);

  const handleRestore = async (entityType: string, id: string) => {
    try {
      await restoreMutation.mutateAsync({ entityType, id });
      showToast('Item restored successfully', 'success');
    } catch {
      showToast('Failed to restore item', 'error');
    }
  };

  const handlePermanentDelete = (entityType: string, id: string, title: string) => {
    const confirmMessage = `Permanently delete "${title}"? This action cannot be undone.`;

    if (Platform.OS === 'web') {
      if (window.confirm(confirmMessage)) {
        permanentDeleteMutation.mutate(
          { entityType, id },
          {
            onSuccess: () => showToast('Item permanently deleted', 'info'),
            onError: () => showToast('Failed to permanently delete item', 'error'),
          }
        );
      }
    } else {
      Alert.alert(
        'Delete Permanently?',
        confirmMessage,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete Permanently',
            style: 'destructive',
            onPress: () => {
              permanentDeleteMutation.mutate(
                { entityType, id },
                {
                  onSuccess: () => showToast('Item permanently deleted', 'info'),
                  onError: () => showToast('Failed to permanently delete item', 'error'),
                }
              );
            },
          },
        ]
      );
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.banner}>
        <Ionicons name="information-circle-outline" size={18} color={theme.colors.primary} />
        <Text style={[styles.bannerText, { color: theme.colors.text + '90' }]}>
          Deleted items are kept for 30 days before permanent deletion.
        </Text>
      </View>

      {isLoading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      ) : items.length === 0 ? (
        <View style={styles.centerContainer}>
          <Ionicons name="trash-outline" size={48} color={theme.colors.text + '40'} />
          <Text style={[styles.emptyText, { color: theme.colors.text + '80', marginTop: 12 }]}>
            Trash is empty
          </Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => `${item.entityType}-${item._id}`}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor={theme.colors.primary} />
          }
          renderItem={({ item }) => (
            <View
              style={[styles.itemCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
            >
              <View style={[styles.iconContainer, { backgroundColor: '#EF444420' }]}>
                <Ionicons name="trash" size={20} color="#EF4444" />
              </View>
              <View style={styles.itemInfo}>
                <Text style={[styles.domainBadge, { color: '#EF4444' }]}>{item.entityType}</Text>
                <Text style={[styles.itemTitle, { color: theme.colors.text }]} numberOfLines={1}>
                  {item.title}
                </Text>
                {item.deletedAt ? (
                  <Text style={[styles.itemSubtitle, { color: theme.colors.text + '60' }]}>
                    Deleted on {new Date(item.deletedAt).toLocaleDateString()}
                  </Text>
                ) : null}
              </View>
              <View style={styles.actionButtons}>
                <TouchableOpacity
                  onPress={() => handleRestore(item.entityType, item._id)}
                  style={[styles.actionBtn, { backgroundColor: theme.colors.primary + '15' }]}
                >
                  <Ionicons name="refresh-outline" size={18} color={theme.colors.primary} />
                  <Text style={[styles.btnText, { color: theme.colors.primary }]}>Restore</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handlePermanentDelete(item.entityType, item._id, item.title)}
                  style={[styles.actionBtn, { backgroundColor: '#EF444415' }]}
                >
                  <Ionicons name="close-circle-outline" size={18} color="#EF4444" />
                </TouchableOpacity>
              </View>
            </View>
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
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  bannerText: {
    fontSize: 13,
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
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
    fontSize: 12,
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  btnText: {
    fontSize: 12,
    fontWeight: '600',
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
