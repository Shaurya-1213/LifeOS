import React from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useNotifications } from '../api/hooks';
import { useNotificationStore } from '../state/NotificationStore';
import { NotificationCard } from '../../../shared/components/notifications/NotificationCard';
import { SearchFilterChip } from '../../../shared/components/search/SearchFilterChip'; // Reuse chip

const FILTERS = ['Unread', 'Read', 'Today', 'Upcoming', 'Completed', 'Dismissed'] as const;

export function NotificationCenterScreen() {
  const { theme } = useAppTheme();
  const { filter, setFilter } = useNotificationStore();
  const { data, isLoading } = useNotifications();

  const filteredData = React.useMemo(() => {
    if (!data) return [];
    switch(filter) {
      case 'Unread': return data.filter(n => n.status === 'Pending');
      case 'Read': return data.filter(n => n.status === 'Read');
      case 'Completed': return data.filter(n => n.status === 'Completed');
      case 'Dismissed': return data.filter(n => n.status === 'Dismissed');
      default: return data;
    }
  }, [data, filter]);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Notification Center</Text>
      
      <View style={{ paddingBottom: 16 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
          {FILTERS.map(f => (
            <SearchFilterChip 
              key={f} 
              label={f} 
              selected={filter === f} 
              onPress={() => setFilter(f)} 
            />
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {isLoading ? (
          <Text style={{ color: theme.colors.text }}>Loading notifications...</Text>
        ) : filteredData.length === 0 ? (
          <Text style={{ color: theme.colors.text + '80' }}>No notifications here.</Text>
        ) : (
          filteredData.map(n => <NotificationCard key={n._id} notification={n} />)
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: 'bold', paddingHorizontal: 16, marginBottom: 16 },
  list: { padding: 16 }
});
