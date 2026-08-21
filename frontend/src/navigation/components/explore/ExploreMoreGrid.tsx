import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

interface MoreItemData {
  id: string;
  name: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  targetScreen: string;
}

const MORE_ITEMS: MoreItemData[] = [
  {
    id: 'more_act',
    name: 'Activity',
    subtitle: 'Your activity history',
    icon: 'pulse-outline',
    color: '#38BDF8',
    targetScreen: 'ActivityFeedScreen',
  },
  {
    id: 'more_fav',
    name: 'Favorites',
    subtitle: 'Saved items',
    icon: 'star-outline',
    color: '#A855F7',
    targetScreen: 'FavoritesScreen',
  },
  {
    id: 'more_time',
    name: 'Timeline',
    subtitle: 'Your life timeline',
    icon: 'calendar-outline',
    color: '#06B6D4',
    targetScreen: 'TimelineHomeScreen',
  },
  {
    id: 'more_wf',
    name: 'Workflows',
    subtitle: 'Automate your routines',
    icon: 'git-network-outline',
    color: '#F59E0B',
    targetScreen: 'WorkflowExecutionDetailsScreen',
  },
  {
    id: 'more_intel',
    name: 'Intelligence',
    subtitle: 'Personal insights',
    icon: 'bulb-outline',
    color: '#8B5CF6',
    targetScreen: 'IntelligenceScreen',
  },
  {
    id: 'more_sync',
    name: 'Sync',
    subtitle: 'Data & offline status',
    icon: 'cloud-outline',
    color: '#3B82F6',
    targetScreen: 'SyncDashboardScreen',
  },
];

export function ExploreMoreGrid() {
  const navigation = useNavigation<any>();

  const handlePress = (item: MoreItemData) => {
    const rootNav = navigation.getParent() || navigation;
    try {
      rootNav.navigate(item.targetScreen);
    } catch {
      navigation.navigate(item.targetScreen);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>More LifeOS</Text>

      {/* Unified Full-Width Glass Card */}
      <View style={styles.cardContainer}>
        {MORE_ITEMS.map((item, index) => {
          const isLast = index === MORE_ITEMS.length - 1;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.row, !isLast && styles.rowBorder]}
              onPress={() => handlePress(item)}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={`${item.name}: ${item.subtitle}`}
            >
              {/* Left: Icon Circle */}
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: item.color + '18', borderColor: item.color + '38' },
                ]}
              >
                <Ionicons name={item.icon} size={19} color={item.color} />
              </View>

              {/* Middle: Titles */}
              <View style={styles.textWrapper}>
                <Text style={styles.cardTitle} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.cardSubtitle} numberOfLines={1}>
                  {item.subtitle}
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
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 26,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.2,
    marginBottom: 12,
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
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  textWrapper: {
    flex: 1,
    justifyContent: 'center',
    marginRight: 8,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F8FAFC',
    letterSpacing: -0.1,
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.52)',
  },
});
