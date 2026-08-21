import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

interface CategoryItemData {
  id: string;
  name: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  targetStack: string;
  targetScreen?: string;
}

const CATEGORIES: CategoryItemData[] = [
  {
    id: 'cat_prod',
    name: 'Productivity',
    subtitle: 'Tasks & routines',
    icon: 'checkmark-circle-outline',
    color: '#3B82F6',
    targetStack: 'ProductivityStack',
    targetScreen: 'PlannerScreen',
  },
  {
    id: 'cat_fin',
    name: 'Finance',
    subtitle: 'Money & spending',
    icon: 'wallet-outline',
    color: '#22C55E',
    targetStack: 'HomeStack',
    targetScreen: 'FinanceDashboard',
  },
  {
    id: 'cat_pers',
    name: 'Personal',
    subtitle: 'People & life',
    icon: 'person-outline',
    color: '#A855F7',
    targetStack: 'PersonalStack',
  },
  {
    id: 'cat_mem',
    name: 'Memories',
    subtitle: 'Moments & journals',
    icon: 'heart-outline',
    color: '#EC4899',
    targetStack: 'MemoriesStack',
  },
  {
    id: 'cat_trav',
    name: 'Travel',
    subtitle: 'Trips & places',
    icon: 'airplane-outline',
    color: '#06B6D4',
    targetStack: 'TravelStack',
  },
  {
    id: 'cat_veh',
    name: 'Vehicle',
    subtitle: 'Cars & maintenance',
    icon: 'car-outline',
    color: '#F59E0B',
    targetStack: 'VehicleStack',
  },
  {
    id: 'cat_food',
    name: 'Food',
    subtitle: 'Meals & experiences',
    icon: 'restaurant-outline',
    color: '#22C55E',
    targetStack: 'FoodStack',
  },
  {
    id: 'cat_ent',
    name: 'Entertainment',
    subtitle: 'Media & favorites',
    icon: 'play-outline',
    color: '#EF4444',
    targetStack: 'EntertainmentStack',
  },
  {
    id: 'cat_doc',
    name: 'Documents',
    subtitle: 'Important files',
    icon: 'document-text-outline',
    color: '#38BDF8',
    targetStack: 'DocumentStack',
  },
  {
    id: 'cat_biz',
    name: 'Business',
    subtitle: 'Ideas & meetings',
    icon: 'briefcase-outline',
    color: '#8B5CF6',
    targetStack: 'BusinessStack',
  },
];

export function ExploreCategoryGrid() {
  const navigation = useNavigation<any>();

  const handlePress = (item: CategoryItemData) => {
    const rootNav = navigation.getParent() || navigation;
    if (item.targetStack && item.targetScreen) {
      try {
        rootNav.navigate(item.targetStack, { screen: item.targetScreen });
      } catch {
        navigation.navigate(item.targetStack, { screen: item.targetScreen });
      }
    } else if (item.targetStack) {
      try {
        rootNav.navigate(item.targetStack);
      } catch {
        navigation.navigate(item.targetStack);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Categories</Text>

      {/* Unified Full-Width Glass Card */}
      <View style={styles.cardContainer}>
        {CATEGORIES.map((cat, index) => {
          const isLast = index === CATEGORIES.length - 1;
          return (
            <TouchableOpacity
              key={cat.id}
              style={[styles.row, !isLast && styles.rowBorder]}
              onPress={() => handlePress(cat)}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={`${cat.name}: ${cat.subtitle}`}
            >
              {/* Left: Icon Circle */}
              <View
                style={[
                  styles.iconCircle,
                  { backgroundColor: cat.color + '18', borderColor: cat.color + '38' },
                ]}
              >
                <Ionicons name={cat.icon} size={19} color={cat.color} />
              </View>

              {/* Middle: Titles */}
              <View style={styles.textWrapper}>
                <Text style={styles.cardTitle} numberOfLines={1}>
                  {cat.name}
                </Text>
                <Text style={styles.cardSubtitle} numberOfLines={1}>
                  {cat.subtitle}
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
