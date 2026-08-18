import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useActivityFeed } from '@/modules/activity/api/hooks';
import { ActivityCard } from '@/modules/activity/components/ActivityCard';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

export function ActivitySummaryWidget() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const { data: activities = [] } = useActivityFeed({
    limit: 5,
    startDate: today.toISOString(),
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Ionicons name="pulse" size={18} color={theme.colors.primary} style={{ marginRight: 6 }} />
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Today's Activity</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('ActivityFeedScreen')}>
          <Text style={[styles.viewAll, { color: theme.colors.primary }]}>View Feed</Text>
        </TouchableOpacity>
      </View>

      {activities.length === 0 ? (
        <View style={[styles.emptyCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.emptyText, { color: theme.colors.text + '70' }]}>
            No activity recorded today yet.
          </Text>
        </View>
      ) : (
        activities.slice(0, 3).map((activity) => (
          <ActivityCard key={activity._id} activity={activity} />
        ))
      )}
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
  emptyCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 13,
    fontWeight: '500',
  },
});
