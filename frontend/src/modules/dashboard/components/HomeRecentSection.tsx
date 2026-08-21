import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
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
  meeting: { label: 'Business', icon: 'calendar-outline', color: '#8B5CF6' },
  business: { label: 'Business', icon: 'briefcase-outline', color: '#8B5CF6' },
  project: { label: 'Business', icon: 'folder-outline', color: '#8B5CF6' },
  idea: { label: 'Business', icon: 'bulb-outline', color: '#60A5FA' },
  client: { label: 'Business', icon: 'people-outline', color: '#8B5CF6' },
  expense: { label: 'Finance', icon: 'cash-outline', color: '#22C55E' },
  finance: { label: 'Finance', icon: 'wallet-outline', color: '#22C55E' },
  payment: { label: 'Finance', icon: 'card-outline', color: '#22C55E' },
  vehicle: { label: 'Vehicle', icon: 'car-outline', color: '#06B6D4' },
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

function formatTimeAgo(dateStr: string): string {
  if (!dateStr) return 'just now';
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / (1000 * 60));
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function getActionLabel(action: string): string {
  switch (action) {
    case 'VIEW':
      return 'Viewed';
    case 'UPDATE':
      return 'Edited';
    case 'CREATE':
      return 'Created';
    case 'COMPLETE':
      return 'Completed';
    default:
      return 'Interacted';
  }
}

export function HomeRecentSection() {
  const navigation = useNavigation<any>();
  const { data: activityItems, isLoading, isError, refetch } = useActivityFeed({ limit: 12 });

  // Deduplicate and select maximum 5 unique entities sorted newest first
  const recentList = useMemo(() => {
    if (!Array.isArray(activityItems)) return [];
    const seenEntities = new Set<string>();
    const list: IActivityItem[] = [];

    for (const item of activityItems) {
      const key = `${item.entityType}_${item.entityId}`;
      if (!seenEntities.has(key)) {
        seenEntities.add(key);
        list.push(item);
        if (list.length >= 5) break;
      }
    }
    return list;
  }, [activityItems]);

  const handleSeeAll = () => {
    const rootNav = navigation.getParent() || navigation;
    try {
      rootNav.navigate('RecentlyViewedScreen');
    } catch {
      navigation.navigate('RecentlyViewedScreen');
    }
  };

  const handleItemPress = (item: IActivityItem) => {
    if (item.metadata?.navigation) {
      NavigationResolver.navigate(navigation, item.metadata.navigation);
    } else {
      NavigationResolver.navigate(navigation, {
        entityType: item.entityType,
        entityId: item.entityId,
      });
    }
  };

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recent</Text>
        <TouchableOpacity
          onPress={handleSeeAll}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="See all recent items"
        >
          <Text style={styles.seeAllText}>See all →</Text>
        </TouchableOpacity>
      </View>

      {/* Loading Skeleton */}
      {isLoading && (
        <View style={styles.cardContainer}>
          {[1, 2, 3].map((k) => (
            <View key={k} style={[styles.skeletonRow, k < 3 && styles.rowBorder]}>
              <View style={styles.skeletonIcon} />
              <View style={styles.skeletonTextWrapper}>
                <View style={styles.skeletonTitle} />
                <View style={styles.skeletonSubtitle} />
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Error State */}
      {isError && !isLoading && (
        <View style={[styles.cardContainer, styles.stateContainer]}>
          <Ionicons name="alert-circle-outline" size={24} color="#EF4444" />
          <Text style={styles.errorText}>Couldn't load recent activity</Text>
          <TouchableOpacity onPress={() => refetch()} style={styles.retryBtn}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Empty State */}
      {!isLoading && !isError && recentList.length === 0 && (
        <View style={[styles.cardContainer, styles.stateContainer]}>
          <Ionicons name="time-outline" size={24} color="#64748B" />
          <Text style={styles.emptyTitle}>Nothing recent yet</Text>
          <Text style={styles.emptySubtitle}>
            Start using LifeOS and your recent items will appear here.
          </Text>
        </View>
      )}

      {/* 5-Item Compact List */}
      {!isLoading && !isError && recentList.length > 0 && (
        <View style={styles.cardContainer}>
          {recentList.map((item, index) => {
            const isLast = index === recentList.length - 1;
            const typeKey = (item.entityType || '').toLowerCase();
            const config = DOMAIN_CONFIG[typeKey] || {
              label: item.entityType || 'General',
              icon: 'time-outline' as const,
              color: '#3B82F6',
            };
            const title =
              item.metadata?.entityTitle || item.description || `${config.label} item`;
            const actionText = getActionLabel(item.action);
            const timeAgo = formatTimeAgo(item.createdAt || item.updatedAt);
            const subtitle = `${config.label} · ${actionText} ${timeAgo}`;

            return (
              <TouchableOpacity
                key={item._id || `${item.entityId}_${index}`}
                style={[styles.row, !isLast && styles.rowBorder]}
                onPress={() => handleItemPress(item)}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel={`${title}: ${subtitle}`}
              >
                {/* Domain Icon Container */}
                <View
                  style={[
                    styles.iconCircle,
                    { backgroundColor: config.color + '18', borderColor: config.color + '38' },
                  ]}
                >
                  <Ionicons name={config.icon} size={18} color={config.color} />
                </View>

                {/* Center Title & Subtitle */}
                <View style={styles.textWrapper}>
                  <Text style={styles.itemTitle} numberOfLines={1}>
                    {title}
                  </Text>
                  <Text style={styles.itemSubtitle} numberOfLines={1}>
                    {subtitle}
                  </Text>
                </View>

                {/* Right Chevron */}
                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color="rgba(255, 255, 255, 0.35)"
                />
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.2,
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3B82F6',
  },
  cardContainer: {
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.07)',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 14,
    minHeight: 60,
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
  stateContainer: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
    marginTop: 4,
  },
  emptySubtitle: {
    fontSize: 12,
    color: '#AEB6C7',
    textAlign: 'center',
    lineHeight: 16,
    maxWidth: 240,
  },
  errorText: {
    fontSize: 13,
    color: '#EF4444',
    marginTop: 4,
  },
  retryBtn: {
    marginTop: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  retryText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3B82F6',
  },
  skeletonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
  },
  skeletonIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginRight: 12,
  },
  skeletonTextWrapper: {
    flex: 1,
    gap: 6,
  },
  skeletonTitle: {
    width: '60%',
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  skeletonSubtitle: {
    width: '40%',
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
});
