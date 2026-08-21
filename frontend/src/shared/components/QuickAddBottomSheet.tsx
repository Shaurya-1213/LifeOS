import React, { useState, useMemo } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  TextInput,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useQuickCaptureStore, CaptureType } from '@/core/capture/QuickCaptureStore';

interface QuickAddBottomSheetProps {
  visible: boolean;
  onClose: () => void;
}

interface ActionItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'PRODUCTIVITY' | 'FINANCE' | 'PERSONAL' | 'TRAVEL' | 'VEHICLE' | 'FOOD' | 'ENTERTAINMENT';
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  targetStack?: string;
  targetScreen?: string;
  quickCaptureType?: CaptureType;
}

interface CategoryGroup {
  id: 'PRODUCTIVITY' | 'FINANCE' | 'PERSONAL' | 'TRAVEL' | 'VEHICLE' | 'FOOD' | 'ENTERTAINMENT';
  title: string;
  items: ActionItem[];
}

const CATEGORY_GROUPS: CategoryGroup[] = [
  {
    id: 'PRODUCTIVITY',
    title: 'PRODUCTIVITY',
    items: [
      {
        id: 'prod_task',
        title: 'Task',
        subtitle: 'Add a task or routine to your planner',
        category: 'PRODUCTIVITY',
        icon: 'checkmark-circle-outline',
        color: '#3B82F6',
        targetStack: 'ProductivityStack',
        targetScreen: 'PlannerScreen',
        quickCaptureType: 'TASK',
      },
      {
        id: 'prod_project',
        title: 'Project',
        subtitle: 'Create a personal or business project',
        category: 'PRODUCTIVITY',
        icon: 'folder-outline',
        color: '#3B82F6',
        targetStack: 'BusinessStack',
        targetScreen: 'AddEditProject',
      },
      {
        id: 'prod_meeting',
        title: 'Meeting',
        subtitle: 'Schedule a meeting with agenda and notes',
        category: 'PRODUCTIVITY',
        icon: 'calendar-outline',
        color: '#8B5CF6',
        targetStack: 'BusinessStack',
        targetScreen: 'AddEditMeeting',
      },
      {
        id: 'prod_idea',
        title: 'Idea',
        subtitle: 'Capture a new concept, venture or idea',
        category: 'PRODUCTIVITY',
        icon: 'bulb-outline',
        color: '#60A5FA',
        targetStack: 'BusinessStack',
        targetScreen: 'AddEditIdea',
      },
    ],
  },
  {
    id: 'FINANCE',
    title: 'FINANCE',
    items: [
      {
        id: 'fin_expense',
        title: 'Expense',
        subtitle: 'Record an expense or financial transaction',
        category: 'FINANCE',
        icon: 'cash-outline',
        color: '#22C55E',
        targetStack: 'HomeStack',
        targetScreen: 'AddEditPayment',
        quickCaptureType: 'EXPENSE',
      },
      {
        id: 'fin_payment',
        title: 'Payment',
        subtitle: 'Log an incoming or outgoing payment',
        category: 'FINANCE',
        icon: 'card-outline',
        color: '#06B6D4',
        targetStack: 'HomeStack',
        targetScreen: 'AddEditPayment',
      },
    ],
  },
  {
    id: 'PERSONAL',
    title: 'PERSONAL',
    items: [
      {
        id: 'pers_people',
        title: 'People',
        subtitle: 'Add a contact or person profile',
        category: 'PERSONAL',
        icon: 'person-outline',
        color: '#A855F7',
        targetStack: 'PersonalStack',
        targetScreen: 'AddEditPerson',
      },
      {
        id: 'pers_medical',
        title: 'Medical Record',
        subtitle: 'Log prescriptions, health reports or vitals',
        category: 'PERSONAL',
        icon: 'heart-outline',
        color: '#EF4444',
        targetStack: 'PersonalStack',
        targetScreen: 'AddEditMedical',
      },
      {
        id: 'pers_memories',
        title: 'Memories',
        subtitle: 'Save a photo, milestone or reflection',
        category: 'PERSONAL',
        icon: 'images-outline',
        color: '#06B6D4',
        targetStack: 'MemoriesStack',
        targetScreen: 'AddEditMemory',
        quickCaptureType: 'MEMORY',
      },
      {
        id: 'pers_notes',
        title: 'Notes & Journal',
        subtitle: 'Write a journal entry or quick thought',
        category: 'PERSONAL',
        icon: 'document-text-outline',
        color: '#F59E0B',
        targetStack: 'MemoriesStack',
        targetScreen: 'JournalEditor',
      },
    ],
  },
  {
    id: 'TRAVEL',
    title: 'TRAVEL',
    items: [
      {
        id: 'trav_trip',
        title: 'Trip',
        subtitle: 'Plan a travel journey, dates and budget',
        category: 'TRAVEL',
        icon: 'airplane-outline',
        color: '#38BDF8',
        targetStack: 'TravelStack',
        targetScreen: 'AddEditTrip',
      },
      {
        id: 'trav_place',
        title: 'Place',
        subtitle: 'Save a destination or place to visit',
        category: 'TRAVEL',
        icon: 'location-outline',
        color: '#A855F7',
        targetStack: 'TravelStack',
        targetScreen: 'PlaceSearch',
      },
      {
        id: 'trav_documents',
        title: 'Documents',
        subtitle: 'Upload IDs, passports, tickets and files',
        category: 'TRAVEL',
        icon: 'document-text-outline',
        color: '#3B82F6',
        targetStack: 'DocumentStack',
        targetScreen: 'UploadDocument',
      },
    ],
  },
  {
    id: 'VEHICLE',
    title: 'VEHICLE',
    items: [
      {
        id: 'veh_vehicle',
        title: 'Vehicle',
        subtitle: 'Register car, bike or vehicle specs',
        category: 'VEHICLE',
        icon: 'car-outline',
        color: '#06B6D4',
        targetStack: 'VehicleStack',
        targetScreen: 'AddEditVehicle',
      },
      {
        id: 'veh_service',
        title: 'Service & Maintenance',
        subtitle: 'Log vehicle repairs, service and fuel history',
        category: 'VEHICLE',
        icon: 'build-outline',
        color: '#F59E0B',
        targetStack: 'VehicleStack',
        targetScreen: 'ServiceHistory',
      },
    ],
  },
  {
    id: 'FOOD',
    title: 'FOOD',
    items: [
      {
        id: 'food_dish',
        title: 'Food & Recipe',
        subtitle: 'Save a culinary dish, recipe or meal',
        category: 'FOOD',
        icon: 'restaurant-outline',
        color: '#22C55E',
        targetStack: 'FoodStack',
        targetScreen: 'AddEditFood',
      },
      {
        id: 'food_experience',
        title: 'Dining Experience',
        subtitle: 'Log restaurant reviews and dining ratings',
        category: 'FOOD',
        icon: 'wine-outline',
        color: '#A855F7',
        targetStack: 'FoodStack',
        targetScreen: 'AddEditExperience',
      },
    ],
  },
  {
    id: 'ENTERTAINMENT',
    title: 'ENTERTAINMENT',
    items: [
      {
        id: 'ent_media',
        title: 'Media Item',
        subtitle: 'Track a movie, book, show or album',
        category: 'ENTERTAINMENT',
        icon: 'play-outline',
        color: '#EF4444',
        targetStack: 'EntertainmentStack',
        targetScreen: 'AddEditMedia',
      },
      {
        id: 'ent_entertainment',
        title: 'Entertainment List',
        subtitle: 'View and organize your watchlist and games',
        category: 'ENTERTAINMENT',
        icon: 'film-outline',
        color: '#A855F7',
        targetStack: 'EntertainmentStack',
        targetScreen: 'MediaList',
      },
    ],
  },
];

export function QuickAddBottomSheet({ visible, onClose }: QuickAddBottomSheetProps) {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const openQuickCapture = useQuickCaptureStore((s) => s.open);

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CATEGORY_GROUPS;

    return CATEGORY_GROUPS.map((group) => {
      const matchingItems = group.items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (q === 'car' && item.id.includes('veh')) ||
          (q === 'receipt' && item.id.includes('fin'))
      );
      return {
        ...group,
        items: matchingItems,
      };
    }).filter((group) => group.items.length > 0);
  }, [searchQuery]);

  const handleSelectAction = (action: ActionItem) => {
    onClose();

    setTimeout(() => {
      if (action.quickCaptureType) {
        openQuickCapture(action.quickCaptureType);
        return;
      }

      const rootNav = navigation.getParent() || navigation;
      if (action.targetStack && action.targetScreen) {
        try {
          rootNav.navigate(action.targetStack, { screen: action.targetScreen });
        } catch {
          navigation.navigate(action.targetStack, { screen: action.targetScreen });
        }
      } else if (action.targetScreen) {
        try {
          rootNav.navigate(action.targetScreen);
        } catch {
          navigation.navigate(action.targetScreen);
        }
      }
    }, 120);
  };

  const handleOpenQuickCapture = () => {
    onClose();
    setTimeout(() => {
      openQuickCapture('TASK');
    }, 120);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        {/* Dimmed backdrop */}
        <TouchableOpacity
          style={styles.backdrop}
          onPress={onClose}
          activeOpacity={1}
          accessibilityLabel="Close overlay"
        />

        {/* Smoked Dark Glass Sheet firmly locked at top: 100 so it can never shoot up */}
        <View style={styles.sheet}>
          {/* Centered Drag Handle */}
          <View style={styles.handle} />

          {/* Header */}
          <View style={styles.headerRow}>
            <View style={styles.headerTitles}>
              <Text style={styles.title}>Create something</Text>
              <Text style={styles.subtitle}>Everything you can add to LifeOS</Text>
            </View>

            <TouchableOpacity
              onPress={onClose}
              style={styles.closeBtn}
              accessibilityRole="button"
              accessibilityLabel="Close Create sheet"
              activeOpacity={0.7}
            >
              <Ionicons name="close" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {/* Compact Quick Capture Small Tab */}
          <TouchableOpacity
            style={styles.compactQuickCaptureCard}
            onPress={handleOpenQuickCapture}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="Quick Capture: Add in seconds"
          >
            <View style={styles.compactIconWrapper}>
              <Ionicons name="flash" size={18} color="#818CF8" />
            </View>

            <View style={styles.compactTextWrapper}>
              <Text style={styles.compactTitle}>Quick Capture</Text>
              <Text style={styles.compactSubtitle}>Add in seconds</Text>
            </View>

            <Ionicons name="chevron-forward" size={18} color="#B8C0D0" />
          </TouchableOpacity>

          {/* Search Input Field */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#AEB6C7" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="What do you want to add?"
              placeholderTextColor="#929AAA"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
              autoCorrect={false}
              clearButtonMode="while-editing"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                onPress={() => setSearchQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search text"
              >
                <Ionicons name="close-circle" size={18} color="#64748B" />
              </TouchableOpacity>
            )}
          </View>

          {/* Vertically Scrollable Full-Width List */}
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {filteredGroups.map((group) => (
              <View key={group.id} style={styles.categorySection}>
                <Text style={styles.categoryTitle}>{group.title}</Text>

                <View style={styles.listContainer}>
                  {group.items.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.fullWidthCard}
                      onPress={() => handleSelectAction(item)}
                      activeOpacity={0.7}
                      accessibilityRole="button"
                      accessibilityLabel={`${item.title}: ${item.subtitle}`}
                    >
                      {/* Left: Icon Container with Accent Glow */}
                      <View
                        style={[
                          styles.iconContainer,
                          { backgroundColor: item.color + '18', borderColor: item.color + '38' },
                        ]}
                      >
                        <Ionicons name={item.icon} size={22} color={item.color} />
                      </View>

                      {/* Middle: Title & Subtitle */}
                      <View style={styles.textContainer}>
                        <Text style={styles.cardTitle} numberOfLines={1}>
                          {item.title}
                        </Text>
                        <Text style={styles.cardSubtitle} numberOfLines={1}>
                          {item.subtitle}
                        </Text>
                      </View>

                      {/* Right: Chevron Arrow */}
                      <Ionicons
                        name="chevron-forward"
                        size={18}
                        color="rgba(255, 255, 255, 0.35)"
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}

            {filteredGroups.length === 0 && (
              <View style={styles.emptySearchContainer}>
                <Ionicons name="search-outline" size={36} color="#64748B" />
                <Text style={styles.emptySearchText}>
                  No creation options found for "{searchQuery}"
                </Text>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.62)',
  },
  sheet: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#0B1019',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderTopWidth: 1.2,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    paddingTop: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -8 },
        shadowOpacity: 0.5,
        shadowRadius: 16,
      },
      android: {
        elevation: 20,
      },
    }),
  },
  handle: {
    width: 62,
    height: 5,
    backgroundColor: 'rgba(220, 225, 240, 0.45)',
    borderRadius: 10,
    alignSelf: 'center',
    marginBottom: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  headerTitles: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.2,
  },
  subtitle: {
    fontSize: 14,
    color: '#AEB6C7',
    marginTop: 2,
  },
  closeBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  compactQuickCaptureCard: {
    marginHorizontal: 20,
    marginBottom: 12,
    height: 58,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  compactIconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#1E1B4B',
    borderWidth: 1,
    borderColor: 'rgba(129, 140, 248, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  compactTextWrapper: {
    flex: 1,
    marginLeft: 12,
  },
  compactTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  compactSubtitle: {
    fontSize: 12,
    color: '#AEB6C7',
    marginTop: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderRadius: 14,
    marginHorizontal: 20,
    marginBottom: 12,
    paddingHorizontal: 14,
    height: 48,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    height: '100%',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 160,
  },
  categorySection: {
    marginBottom: 18,
  },
  categoryTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#AEB6C7',
    letterSpacing: 0.8,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  listContainer: {
    gap: 8,
  },
  fullWidthCard: {
    width: '100%',
    height: 68,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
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
    color: 'rgba(255, 255, 255, 0.55)',
  },
  emptySearchContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptySearchText: {
    color: '#94A3B8',
    fontSize: 14,
    marginTop: 10,
    textAlign: 'center',
  },
});
