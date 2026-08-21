import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useActivityFeed } from '@/modules/activity/api/hooks';
import { IActivityItem } from '@/modules/activity/api/activity.endpoints';
import { NavigationResolver } from '@/modules/search/navigation/NavigationResolver';

const DOMAIN_CONFIG: Record<
  string,
  { label: string; icon: keyof typeof Ionicons.glyphMap; color: string }
> = {
  trip: { label: 'Travel', icon: 'airplane-outline', color: '#38BDF8' },
  travel: { label: 'Travel', icon: 'airplane-outline', color: '#38BDF8' },
  place: { label: 'Travel', icon: 'location-outline', color: '#38BDF8' },
  task: { label: 'Productivity', icon: 'checkmark-circle-outline', color: '#3B82F6' },
  productivity: { label: 'Productivity', icon: 'checkmark-circle-outline', color: '#3B82F6' },
  meeting: { label: 'Meetings', icon: 'calendar-outline', color: '#8B5CF6' },
  meetings: { label: 'Meetings', icon: 'calendar-outline', color: '#8B5CF6' },
  business: { label: 'Business', icon: 'briefcase-outline', color: '#8B5CF6' },
  project: { label: 'Business', icon: 'folder-outline', color: '#8B5CF6' },
  idea: { label: 'Business', icon: 'bulb-outline', color: '#60A5FA' },
  client: { label: 'Business', icon: 'people-outline', color: '#8B5CF6' },
  expense: { label: 'Finance', icon: 'cash-outline', color: '#22C55E' },
  finance: { label: 'Finance', icon: 'cash-outline', color: '#22C55E' },
  payment: { label: 'Finance', icon: 'card-outline', color: '#22C55E' },
  vehicle: { label: 'Vehicle', icon: 'car-outline', color: '#F59E0B' },
  person: { label: 'Personal', icon: 'person-outline', color: '#A855F7' },
  personal: { label: 'Personal', icon: 'person-outline', color: '#A855F7' },
  medical: { label: 'Personal', icon: 'heart-outline', color: '#EF4444' },
  memory: { label: 'Memories', icon: 'images-outline', color: '#EC4899' },
  memories: { label: 'Memories', icon: 'images-outline', color: '#EC4899' },
  food: { label: 'Food', icon: 'restaurant-outline', color: '#22C55E' },
  experience: { label: 'Food', icon: 'wine-outline', color: '#A855F7' },
  entertainment: { label: 'Entertainment', icon: 'play-outline', color: '#EF4444' },
  media: { label: 'Entertainment', icon: 'film-outline', color: '#EF4444' },
  document: { label: 'Documents', icon: 'document-text-outline', color: '#38BDF8' },
};

const DEFAULT_VIEWED_ITEMS = [
  {
    id: 'rec_1',
    title: 'Goa Trip',
    domain: 'Travel',
    action: 'Viewed 12 min ago',
    icon: 'airplane-outline' as const,
    color: '#06B6D4',
  },
  {
    id: 'rec_2',
    title: "Today's Tasks",
    domain: 'Productivity',
    action: 'Viewed 34 min ago',
    icon: 'checkmark-circle-outline' as const,
    color: '#3B82F6',
  },
  {
    id: 'rec_3',
    title: 'Vehicle Service',
    domain: 'Vehicle',
    action: 'Viewed 1h ago',
    icon: 'car-outline' as const,
    color: '#F59E0B',
  },
  {
    id: 'rec_4',
    title: 'Monthly Expenses',
    domain: 'Finance',
    action: 'Viewed 2h ago',
    icon: 'cash-outline' as const,
    color: '#22C55E',
  },
  {
    id: 'rec_5',
    title: 'Meeting with Aditya',
    domain: 'Meetings',
    action: 'Viewed 3h ago',
    icon: 'calendar-outline' as const,
    color: '#8B5CF6',
  },
];

const DEFAULT_EDITED_ITEMS = [
  {
    id: 'rec_e1',
    title: 'Goa Trip Itinerary',
    domain: 'Travel',
    action: 'Edited 25 min ago',
    icon: 'airplane-outline' as const,
    color: '#06B6D4',
  },
  {
    id: 'rec_e2',
    title: 'Grocery Checklist',
    domain: 'Productivity',
    action: 'Edited 1h ago',
    icon: 'checkmark-circle-outline' as const,
    color: '#3B82F6',
  },
  {
    id: 'rec_e3',
    title: 'Car Insurance Renewal',
    domain: 'Vehicle',
    action: 'Edited 2h ago',
    icon: 'car-outline' as const,
    color: '#F59E0B',
  },
  {
    id: 'rec_e4',
    title: 'Utility Bill Payment',
    domain: 'Finance',
    action: 'Edited 4h ago',
    icon: 'cash-outline' as const,
    color: '#22C55E',
  },
  {
    id: 'rec_e5',
    title: 'Sprint 50 Review Notes',
    domain: 'Business',
    action: 'Edited 6h ago',
    icon: 'briefcase-outline' as const,
    color: '#8B5CF6',
  },
];

function formatTimeAgo(dateStr: string): string {
  if (!dateStr) return 'just now';
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / (1000 * 60));
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export function ExploreRecentSection() {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<'Viewed' | 'Edited'>('Viewed');

  const { data: activityData, isLoading } = useActivityFeed({
    action: activeTab === 'Viewed' ? 'VIEW' : 'UPDATE',
    limit: 10,
  });

  const displayList = useMemo(() => {
    if (Array.isArray(activityData) && activityData.length > 0) {
      const seen = new Set<string>();
      const items: any[] = [];
      for (const act of activityData) {
        const key = `${act.entityType}_${act.entityId}`;
        if (!seen.has(key)) {
          seen.add(key);
          const typeKey = (act.entityType || '').toLowerCase();
          const cfg = DOMAIN_CONFIG[typeKey] || {
            label: act.entityType || 'Activity',
            icon: 'time-outline' as const,
            color: '#3B82F6',
          };
          items.push({
            id: act._id || `${act.entityId}_${items.length}`,
            title: act.metadata?.entityTitle || act.description || `${cfg.label} item`,
            domain: cfg.label,
            action: `${activeTab} ${formatTimeAgo(act.createdAt || act.updatedAt)}`,
            icon: cfg.icon,
            color: cfg.color,
            metadata: act.metadata,
            entityType: act.entityType,
            entityId: act.entityId,
          });
          if (items.length >= 5) break;
        }
      }
      return items;
    }
    return activeTab === 'Viewed' ? DEFAULT_VIEWED_ITEMS : DEFAULT_EDITED_ITEMS;
  }, [activityData, activeTab]);

  const handleItemPress = (item: any) => {
    if (item.metadata?.navigation) {
      NavigationResolver.navigate(navigation, item.metadata.navigation);
    } else if (item.entityType && item.entityId) {
      NavigationResolver.navigate(navigation, {
        entityType: item.entityType,
        entityId: item.entityId,
      });
    }
  };

  const handleViewAll = () => {
    const rootNav = navigation.getParent() || navigation;
    try {
      rootNav.navigate('RecentlyViewedScreen');
    } catch {
      navigation.navigate('RecentlyViewedScreen');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Recent</Text>

      {/* Segmented Control */}
      <View style={styles.segmentedControl}>
        <TouchableOpacity
          style={[styles.segmentBtn, activeTab === 'Viewed' && styles.segmentBtnActive]}
          onPress={() => setActiveTab('Viewed')}
          activeOpacity={0.8}
        >
          <Text style={[styles.segmentText, activeTab === 'Viewed' && styles.segmentTextActive]}>
            Viewed
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.segmentBtn, activeTab === 'Edited' && styles.segmentBtnActive]}
          onPress={() => setActiveTab('Edited')}
          activeOpacity={0.8}
        >
          <Text style={[styles.segmentText, activeTab === 'Edited' && styles.segmentTextActive]}>
            Edited
          </Text>
        </TouchableOpacity>
      </View>

      {/* Unified Glass Card */}
      <View style={styles.cardContainer}>
        {displayList.map((item, index) => {
          const isLast = index === displayList.length - 1;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.row, !isLast && styles.rowBorder]}
              onPress={() => handleItemPress(item)}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={`${item.title}: ${item.domain} • ${item.action}`}
            >
              {/* Left: Icon Squircle */}
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: item.color + '18', borderColor: item.color + '38' },
                ]}
              >
                <Ionicons name={item.icon} size={18} color={item.color} />
              </View>

              {/* Middle: Title & Metadata */}
              <View style={styles.textWrapper}>
                <Text style={styles.itemTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.itemSubtitle} numberOfLines={1}>
                  {item.domain} • {item.action}
                </Text>
              </View>

              {/* Right: Chevron */}
              <Ionicons
                name="chevron-forward"
                size={18}
                color="rgba(255, 255, 255, 0.35)"
              />
            </TouchableOpacity>
          );
        })}

        {/* Bottom Centered View All Action */}
        <TouchableOpacity
          style={styles.viewAllRow}
          onPress={handleViewAll}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="View all recent items"
        >
          <Text style={styles.viewAllText}>View all</Text>
          <Ionicons name="chevron-forward" size={14} color="#3B82F6" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.2,
    marginBottom: 12,
  },
  segmentedControl: {
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    padding: 3,
    marginBottom: 14,
  },
  segmentBtn: {
    flex: 1,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: 'rgba(99, 102, 241, 0.24)',
    borderWidth: 1,
    borderColor: 'rgba(129, 140, 248, 0.45)',
  },
  segmentText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#AEB6C7',
  },
  segmentTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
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
    paddingVertical: 13,
    paddingHorizontal: 16,
    minHeight: 62,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textWrapper: {
    flex: 1,
    justifyContent: 'center',
    marginRight: 8,
  },
  itemTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#F8FAFC',
    letterSpacing: -0.1,
    marginBottom: 2,
  },
  itemSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.52)',
  },
  viewAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.06)',
    gap: 4,
  },
  viewAllText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#3B82F6',
  },
});
