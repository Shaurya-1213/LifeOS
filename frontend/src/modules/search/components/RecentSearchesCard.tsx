import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface RecentSearchItem {
  id: string;
  query: string;
  timestamp: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

const DEFAULT_RECENT_SEARCHES: RecentSearchItem[] = [
  {
    id: 'r1',
    query: 'Passport documents',
    timestamp: '2m ago',
    icon: 'time-outline',
    color: '#3B82F6',
  },
  {
    id: 'r2',
    query: 'Meeting with Aditya',
    timestamp: '1h ago',
    icon: 'calendar-outline',
    color: '#8B5CF6',
  },
  {
    id: 'r3',
    query: 'Gym membership payment',
    timestamp: '3h ago',
    icon: 'checkmark-circle-outline',
    color: '#22C55E',
  },
  {
    id: 'r4',
    query: 'Goa trip plan',
    timestamp: '1d ago',
    icon: 'location-outline',
    color: '#F97316',
  },
  {
    id: 'r5',
    query: 'Electricity bill',
    timestamp: '2d ago',
    icon: 'document-text-outline',
    color: '#38BDF8',
  },
];

interface RecentSearchesCardProps {
  recentQueries: string[];
  onSelectQuery: (query: string) => void;
  onClearAll: () => void;
}

export function RecentSearchesCard({
  recentQueries,
  onSelectQuery,
  onClearAll,
}: RecentSearchesCardProps) {
  // If store has history, map it; otherwise render default items
  const items: RecentSearchItem[] =
    recentQueries.length > 0
      ? recentQueries.slice(0, 5).map((q, idx) => ({
          id: `recent_${idx}`,
          query: q,
          timestamp: `${idx + 1}m ago`,
          icon: 'time-outline',
          color: idx % 2 === 0 ? '#3B82F6' : '#8B5CF6',
        }))
      : DEFAULT_RECENT_SEARCHES;

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Recent searches</Text>
        <TouchableOpacity
          onPress={onClearAll}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Clear all recent searches"
        >
          <Text style={styles.clearAllText}>Clear all</Text>
        </TouchableOpacity>
      </View>

      {/* Unified Glass Container */}
      <View style={styles.cardContainer}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.row, isLast && styles.rowLast]}
              onPress={() => onSelectQuery(item.query)}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={`Recent search: ${item.query}`}
            >
              {/* Left Icon Container */}
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: item.color + '18', borderColor: item.color + '38' },
                ]}
              >
                <Ionicons name={item.icon} size={18} color={item.color} />
              </View>

              {/* Center Query Text */}
              <Text style={styles.queryText} numberOfLines={1}>
                {item.query}
              </Text>

              {/* Right Timestamp & Chevron */}
              <View style={styles.rightWrapper}>
                <Text style={styles.timestampText}>{item.timestamp}</Text>
                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color="rgba(255, 255, 255, 0.35)"
                />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
  clearAllText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#3B82F6',
  },
  cardContainer: {
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  queryText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: '#F8FAFC',
    marginRight: 10,
  },
  rightWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  timestampText: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.45)',
  },
});
