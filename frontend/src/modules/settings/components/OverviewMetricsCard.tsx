import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface OverviewMetricsCardProps {
  tasksCount?: number | string;
  eventsCount?: number | string;
  financeAmount?: string;
  tripsCount?: number | string;
}

export function OverviewMetricsCard({
  tasksCount = '24',
  eventsCount = '3',
  financeAmount = '₹12,450',
  tripsCount = '2',
}: OverviewMetricsCardProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Overview</Text>

      <View style={styles.card}>
        {/* Column 1: Tasks */}
        <View style={styles.column}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: 'rgba(59, 130, 246, 0.14)', borderColor: 'rgba(59, 130, 246, 0.3)' },
            ]}
          >
            <Ionicons name="checkmark-circle-outline" size={20} color="#3B82F6" />
          </View>
          <Text style={styles.metricNumber} numberOfLines={1}>
            {tasksCount}
          </Text>
          <Text style={styles.metricLabel} numberOfLines={1}>
            Tasks
          </Text>
        </View>

        {/* Divider */}
        <View style={styles.verticalDivider} />

        {/* Column 2: Events */}
        <View style={styles.column}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: 'rgba(139, 92, 246, 0.14)', borderColor: 'rgba(139, 92, 246, 0.3)' },
            ]}
          >
            <Ionicons name="calendar-outline" size={20} color="#8B5CF6" />
          </View>
          <Text style={styles.metricNumber} numberOfLines={1}>
            {eventsCount}
          </Text>
          <Text style={styles.metricLabel} numberOfLines={1}>
            Events
          </Text>
        </View>

        {/* Divider */}
        <View style={styles.verticalDivider} />

        {/* Column 3: Finance */}
        <View style={styles.column}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: 'rgba(34, 197, 94, 0.14)', borderColor: 'rgba(34, 197, 94, 0.3)' },
            ]}
          >
            <Ionicons name="card-outline" size={20} color="#22C55E" />
          </View>
          <Text style={[styles.metricNumber, styles.financeNumber]} numberOfLines={1}>
            {financeAmount}
          </Text>
          <Text style={styles.metricLabel} numberOfLines={1}>
            This Month
          </Text>
        </View>

        {/* Divider */}
        <View style={styles.verticalDivider} />

        {/* Column 4: Trips */}
        <View style={styles.column}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: 'rgba(249, 115, 22, 0.14)', borderColor: 'rgba(249, 115, 22, 0.3)' },
            ]}
          >
            <Ionicons name="location-outline" size={20} color="#F97316" />
          </View>
          <Text style={styles.metricNumber} numberOfLines={1}>
            {tripsCount}
          </Text>
          <Text style={styles.metricLabel} numberOfLines={1}>
            Trips
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.2,
    marginBottom: 12,
  },
  card: {
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 6,
  },
  column: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  metricNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
    textAlign: 'center',
  },
  financeNumber: {
    fontSize: 16,
  },
  metricLabel: {
    fontSize: 12,
    color: '#AEB6C7',
    textAlign: 'center',
  },
  verticalDivider: {
    width: 1,
    height: '70%',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
});
