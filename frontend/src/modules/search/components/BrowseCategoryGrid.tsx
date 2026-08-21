import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface CategoryItem {
  id: string;
  name: string;
  count: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  targetStack: string;
  targetScreen?: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: 'tasks',
    name: 'Tasks',
    count: '24 items',
    icon: 'checkmark-circle-outline',
    color: '#3B82F6',
    targetStack: 'ProductivityStack',
    targetScreen: 'PlannerScreen',
  },
  {
    id: 'projects',
    name: 'Projects',
    count: '6 items',
    icon: 'folder-outline',
    color: '#3B82F6',
    targetStack: 'BusinessStack',
    targetScreen: 'ProjectList',
  },
  {
    id: 'meetings',
    name: 'Meetings',
    count: '8 items',
    icon: 'calendar-outline',
    color: '#8B5CF6',
    targetStack: 'BusinessStack',
    targetScreen: 'MeetingCalendar',
  },
  {
    id: 'finance',
    name: 'Finance',
    count: '42 items',
    icon: 'cash-outline',
    color: '#22C55E',
    targetStack: 'HomeStack',
    targetScreen: 'PaymentList',
  },
  {
    id: 'people',
    name: 'People',
    count: '18 items',
    icon: 'person-outline',
    color: '#A855F7',
    targetStack: 'PersonalStack',
    targetScreen: 'PersonList',
  },
  {
    id: 'documents',
    name: 'Documents',
    count: '32 items',
    icon: 'document-text-outline',
    color: '#38BDF8',
    targetStack: 'DocumentStack',
    targetScreen: 'DocumentList',
  },
  {
    id: 'trips',
    name: 'Trips',
    count: '5 items',
    icon: 'airplane-outline',
    color: '#06B6D4',
    targetStack: 'TravelStack',
    targetScreen: 'TripList',
  },
  {
    id: 'memories',
    name: 'Memories',
    count: '64 items',
    icon: 'heart-outline',
    color: '#EC4899',
    targetStack: 'MemoriesStack',
    targetScreen: 'MemoryList',
  },
  {
    id: 'vehicles',
    name: 'Vehicles',
    count: '3 items',
    icon: 'car-outline',
    color: '#06B6D4',
    targetStack: 'VehicleStack',
    targetScreen: 'VehicleList',
  },
  {
    id: 'food',
    name: 'Food',
    count: '16 items',
    icon: 'restaurant-outline',
    color: '#22C55E',
    targetStack: 'FoodStack',
    targetScreen: 'FoodList',
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    count: '12 items',
    icon: 'play-outline',
    color: '#EF4444',
    targetStack: 'EntertainmentStack',
    targetScreen: 'MediaList',
  },
  {
    id: 'notes',
    name: 'Notes',
    count: '27 items',
    icon: 'document-text-outline',
    color: '#F59E0B',
    targetStack: 'MemoriesStack',
    targetScreen: 'JournalEditor',
  },
];

interface BrowseCategoryGridProps {
  onSelectCategory: (item: CategoryItem) => void;
  onViewAll?: () => void;
}

export function BrowseCategoryGrid({
  onSelectCategory,
  onViewAll,
}: BrowseCategoryGridProps) {
  return (
    <View style={styles.container}>
      {/* Header Row */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Browse by category</Text>
        <TouchableOpacity
          onPress={onViewAll}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="View all categories"
        >
          <Text style={styles.viewAllText}>View all</Text>
        </TouchableOpacity>
      </View>

      {/* 3-Column Compact Grid */}
      <View style={styles.grid}>
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={styles.card}
            onPress={() => onSelectCategory(cat)}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel={`${cat.name}: ${cat.count}`}
          >
            {/* Left Icon Area */}
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: cat.color + '18', borderColor: cat.color + '38' },
              ]}
            >
              <Ionicons name={cat.icon} size={18} color={cat.color} />
            </View>

            {/* Text Area */}
            <View style={styles.textWrapper}>
              <Text style={styles.categoryName} numberOfLines={1}>
                {cat.name}
              </Text>
              <Text style={styles.categoryCount} numberOfLines={1}>
                {cat.count}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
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
  viewAllText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#3B82F6',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  card: {
    width: '31.5%',
    height: 76,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  categoryName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  categoryCount: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.5)',
  },
});
