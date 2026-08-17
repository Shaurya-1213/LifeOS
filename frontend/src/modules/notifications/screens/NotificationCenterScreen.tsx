import React, { useState } from 'react';
import { View, ScrollView, Text, StyleSheet, TouchableOpacity, RefreshControl, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useNotifications, useNotificationActions } from '../api/hooks';
import { NotificationCard } from '../../../shared/components/notifications/NotificationCard';
import { Ionicons } from '@expo/vector-icons';

const FILTERS = ['All', 'Unread', 'Reminders', 'Sync', 'Automation', 'Intelligence', 'Security'] as const;

export function NotificationCenterScreen() {
  const { theme } = useAppTheme();
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const { data: notifications = [], isLoading, isRefetching, refetch } = useNotifications();
  const { markAllRead } = useNotificationActions();

  const unreadCount = notifications.filter((n: any) => n.status === 'Pending').length;

  const filteredData = React.useMemo(() => {
    if (!notifications) return [];
    switch (selectedFilter) {
      case 'Unread':
        return notifications.filter((n: any) => n.status === 'Pending');
      case 'Reminders':
        return notifications.filter((n: any) => n.providerName === 'ReminderEngine' || n.notificationType === 'Reminder');
      case 'Sync':
        return notifications.filter((n: any) => n.providerName === 'SyncEngine' || n.entityType === 'SyncConflict');
      case 'Automation':
        return notifications.filter((n: any) => n.providerName === 'AutomationEngine' || n.entityType === 'Workflow');
      case 'Intelligence':
        return notifications.filter((n: any) => n.providerName === 'IntelligenceEngine');
      case 'Security':
        return notifications.filter((n: any) => n.providerName === 'SecurityEngine' || n.notificationType === 'Critical');
      default:
        return notifications;
    }
  }, [notifications, selectedFilter]);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: theme.colors.text }]}>Notification Center</Text>
          <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
            {unreadCount > 0 ? `${unreadCount} unread alert(s)` : 'All caught up'}
          </Text>
        </View>

        {unreadCount > 0 && (
          <TouchableOpacity style={styles.markAllBtn} onPress={() => markAllRead()}>
            <Ionicons name="checkmark-done-outline" size={16} color={theme.colors.primary} />
            <Text style={[styles.markAllText, { color: theme.colors.primary }]}>Mark all read</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.filterBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
          {FILTERS.map((f) => {
            const isSelected = selectedFilter === f;
            return (
              <TouchableOpacity
                key={f}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: isSelected ? theme.colors.primary : theme.colors.card,
                    borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                  },
                ]}
                onPress={() => setSelectedFilter(f)}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    { color: isSelected ? '#FFFFFF' : theme.colors.text },
                  ]}
                >
                  {f}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
      >
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={[styles.loadingText, { color: theme.colors.text + '80' }]}>Loading notifications...</Text>
          </View>
        ) : filteredData.length === 0 ? (
          <View style={[styles.emptyCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <Ionicons name="notifications-off-outline" size={44} color={theme.colors.text + '40'} />
            <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>No Notifications</Text>
            <Text style={[styles.emptySubtitle, { color: theme.colors.text + '80' }]}>
              {selectedFilter === 'All'
                ? 'You have no notifications or reminders at this time.'
                : `No notifications found under the "${selectedFilter}" category.`}
            </Text>
          </View>
        ) : (
          filteredData.map((n: any) => <NotificationCard key={n._id || n.id} notification={n} />)
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 13, marginTop: 2 },
  markAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
  },
  markAllText: { fontSize: 12, fontWeight: '600' },
  filterBar: { paddingBottom: 12 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    marginRight: 8,
  },
  filterChipText: { fontSize: 12, fontWeight: '600' },
  list: { paddingHorizontal: 16, paddingBottom: 32 },
  loadingContainer: { alignItems: 'center', marginTop: 40 },
  loadingText: { marginTop: 8, fontSize: 13 },
  emptyCard: { padding: 32, borderRadius: 16, borderWidth: 1, alignItems: 'center', marginTop: 20 },
  emptyTitle: { fontSize: 17, fontWeight: 'bold', marginTop: 12 },
  emptySubtitle: { fontSize: 13, textAlign: 'center', marginTop: 4, lineHeight: 18 },
});
