import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useActivityFeed } from '../api/hooks';
import { ActivityCard } from '../components/ActivityCard';
import { ActivityFilterBar } from '../components/ActivityFilterBar';
import { IActivityItem } from '../api/activity.endpoints';

interface GroupedActivities {
  title: string;
  data: IActivityItem[];
}

export function ActivityFeedScreen() {
  const { theme } = useAppTheme();
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [selectedAction, setSelectedAction] = useState('All');

  const { data: activities = [], isLoading, refetch, isRefetching } = useActivityFeed({
    entityType: selectedDomain !== 'All' ? selectedDomain : undefined,
    action: selectedAction !== 'All' ? selectedAction : undefined,
  });

  const grouped = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const thisWeek = new Date(today);
    thisWeek.setDate(thisWeek.getDate() - 7);

    const todayItems: IActivityItem[] = [];
    const yesterdayItems: IActivityItem[] = [];
    const thisWeekItems: IActivityItem[] = [];
    const earlierItems: IActivityItem[] = [];

    activities.forEach((item) => {
      const itemDate = new Date(item.createdAt);
      if (itemDate >= today) {
        todayItems.push(item);
      } else if (itemDate >= yesterday) {
        yesterdayItems.push(item);
      } else if (itemDate >= thisWeek) {
        thisWeekItems.push(item);
      } else {
        earlierItems.push(item);
      }
    });

    const groups: GroupedActivities[] = [];
    if (todayItems.length > 0) groups.push({ title: 'Today', data: todayItems });
    if (yesterdayItems.length > 0) groups.push({ title: 'Yesterday', data: yesterdayItems });
    if (thisWeekItems.length > 0) groups.push({ title: 'This Week', data: thisWeekItems });
    if (earlierItems.length > 0) groups.push({ title: 'Earlier', data: earlierItems });

    return groups;
  }, [activities]);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ActivityFilterBar
        selectedDomain={selectedDomain}
        onSelectDomain={setSelectedDomain}
        selectedAction={selectedAction}
        onSelectAction={setSelectedAction}
      />

      {isLoading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      ) : activities.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={[styles.emptyText, { color: theme.colors.text + '80' }]}>No activity recorded yet</Text>
        </View>
      ) : (
        <FlatList
          data={grouped}
          keyExtractor={(item) => item.title}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor={theme.colors.primary} />
          }
          renderItem={({ item: group }) => (
            <View style={styles.groupContainer}>
              <Text style={[styles.groupTitle, { color: theme.colors.text + '90' }]}>{group.title}</Text>
              {group.data.map((activity) => (
                <ActivityCard key={activity._id} activity={activity} />
              ))}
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
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  groupContainer: {
    marginBottom: 16,
  },
  groupTitle: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginVertical: 8,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 15,
    fontWeight: '500',
  },
});
