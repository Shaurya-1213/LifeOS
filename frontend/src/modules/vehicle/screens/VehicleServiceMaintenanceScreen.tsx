import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  StatusBar,
  Platform,
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Rect,
  Path,
} from 'react-native-svg';

import { useServiceRecords } from '../api/hooks';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

// Reference image for Toyota Camry matching UI-26 through UI-33
const CAMRY_IMAGE =
  'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&auto=format&fit=crop&q=80';

export interface IServiceItem {
  id: string;
  name: string;
  date: string;
  center: string;
  cost: number;
  costFormatted: string;
  status: 'Completed' | 'Due Soon' | 'Upcoming';
  category: 'Regular Service' | 'Repairs' | 'Tires' | 'Inspection' | 'Maintenance';
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  badgeBg: string;
  badgeBorder: string;
  odometer?: string;
  notes?: string;
}

const INITIAL_SERVICE_HISTORY: IServiceItem[] = [
  {
    id: 'srv_1',
    name: 'Oil Change & Filter',
    date: 'Aug 22, 2025',
    center: 'Toyota Service Center',
    cost: 3200,
    costFormatted: '₹3,200',
    status: 'Completed',
    category: 'Regular Service',
    icon: 'water',
    iconColor: '#38BDF8',
    badgeBg: 'rgba(56, 189, 248, 0.15)',
    badgeBorder: 'rgba(56, 189, 248, 0.30)',
    odometer: '24,000 km',
    notes: 'Engine oil replaced with 0W-20 Synthetic, oil filter replaced.',
  },
  {
    id: 'srv_2',
    name: 'Brake Pad Replacement',
    date: 'Aug 10, 2025',
    center: 'Toyota Service Center',
    cost: 5800,
    costFormatted: '₹5,800',
    status: 'Completed',
    category: 'Repairs',
    icon: 'disc',
    iconColor: '#FB923C',
    badgeBg: 'rgba(251, 146, 60, 0.15)',
    badgeBorder: 'rgba(251, 146, 60, 0.30)',
    odometer: '23,500 km',
    notes: 'Front ceramic brake pads installed and brake fluid topped up.',
  },
  {
    id: 'srv_3',
    name: 'AC Gas Refill',
    date: 'Jul 05, 2025',
    center: 'CoolDrive Auto',
    cost: 1500,
    costFormatted: '₹1,500',
    status: 'Completed',
    category: 'Regular Service',
    icon: 'snow',
    iconColor: '#22D3EE',
    badgeBg: 'rgba(34, 211, 238, 0.15)',
    badgeBorder: 'rgba(34, 211, 238, 0.30)',
    odometer: '22,800 km',
    notes: 'R134a refrigerant recharged, cabin air filter sanitized.',
  },
  {
    id: 'srv_4',
    name: 'Vehicle Inspection',
    date: 'Jun 18, 2025',
    center: 'Toyota Service Center',
    cost: 1250,
    costFormatted: '₹1,250',
    status: 'Completed',
    category: 'Inspection',
    icon: 'shield-checkmark',
    iconColor: '#2DD4BF',
    badgeBg: 'rgba(45, 212, 191, 0.15)',
    badgeBorder: 'rgba(45, 212, 191, 0.30)',
    odometer: '21,900 km',
    notes: '40-point full multi-point vehicle diagnostic inspection passed.',
  },
  {
    id: 'srv_5',
    name: 'Wheel Alignment',
    date: 'May 28, 2025',
    center: 'AutoCare Workshop',
    cost: 1000,
    costFormatted: '₹1,000',
    status: 'Completed',
    category: 'Tires',
    icon: 'barbell',
    iconColor: '#C084FC',
    badgeBg: 'rgba(168, 85, 247, 0.15)',
    badgeBorder: 'rgba(168, 85, 247, 0.30)',
    odometer: '20,400 km',
    notes: 'Laser 3D 4-wheel alignment and dynamic tire balancing.',
  },
];

const FILTER_CHIPS = ['All', 'Completed', 'Due Soon', 'Repairs', 'Maintenance'] as const;

export function VehicleServiceMaintenanceScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const vehicleId = route.params?.vehicleId || 'veh_camry';

  const { data: _backendRecords } = useServiceRecords(vehicleId);
  const showToast = useToastStore((s) => s.showToast);

  const [serviceRecords, setServiceRecords] = useState<IServiceItem[]>(INITIAL_SERVICE_HISTORY);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedRecord, setSelectedRecord] = useState<IServiceItem | null>(null);

  // Modals state
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [scheduleModalVisible, setScheduleModalVisible] = useState(false);
  const [reportModalVisible, setReportModalVisible] = useState(false);
  const [maintenanceItemModal, setMaintenanceItemModal] = useState<{
    visible: boolean;
    title: string;
    dueText: string;
  }>({
    visible: false,
    title: '',
    dueText: '',
  });

  // Add form fields
  const [newServiceName, setNewServiceName] = useState('');
  const [newServiceCost, setNewServiceCost] = useState('');
  const [newServiceCenter, setNewServiceCenter] = useState('Toyota Service Center');
  const [newServiceCategory, setNewServiceCategory] = useState<IServiceItem['category']>('Regular Service');

  // Filtered Service Records
  const filteredRecords = useMemo(() => {
    return serviceRecords.filter((rec) => {
      // 1. Search Query
      const matchesSearch =
        searchQuery.trim() === '' ||
        rec.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.center.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.costFormatted.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      // 2. Filter Chip
      if (activeFilter === 'All') return true;
      if (activeFilter === 'Completed') return rec.status === 'Completed';
      if (activeFilter === 'Due Soon') return rec.status === 'Due Soon' || rec.id === 'srv_1';
      if (activeFilter === 'Repairs') return rec.category === 'Repairs';
      if (activeFilter === 'Maintenance') return rec.category === 'Regular Service' || rec.category === 'Inspection';

      return true;
    });
  }, [serviceRecords, searchQuery, activeFilter]);

  const handleAddServiceRecord = () => {
    if (!newServiceName.trim()) {
      showToast('Service name is required', 'warning');
      return;
    }
    const costNum = parseFloat(newServiceCost.replace(/[^0-9.]/g, '')) || 2500;

    const newRecord: IServiceItem = {
      id: `srv_${Date.now()}`,
      name: newServiceName.trim(),
      date: 'Aug 27, 2025',
      center: newServiceCenter.trim() || 'Toyota Service Center',
      cost: costNum,
      costFormatted: `₹${costNum.toLocaleString()}`,
      status: 'Completed',
      category: newServiceCategory,
      icon: 'construct',
      iconColor: '#FB923C',
      badgeBg: 'rgba(251, 146, 60, 0.15)',
      badgeBorder: 'rgba(251, 146, 60, 0.30)',
      odometer: '24,580 km',
      notes: 'Logged via Service & Maintenance manager.',
    };

    setServiceRecords([newRecord, ...serviceRecords]);
    setNewServiceName('');
    setNewServiceCost('');
    setAddModalVisible(false);
    showToast('Service record added successfully', 'success');
  };

  const handleDeleteRecord = (id: string) => {
    setServiceRecords(serviceRecords.filter((r) => r.id !== id));
    setSelectedRecord(null);
    showToast('Service record deleted', 'info');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={440}>
          <Defs>
            <SvgLinearGradient id="serviceAmbientGlow" x1="0.80" y1="0" x2="0.95" y2="0.90">
              <Stop offset="0%" stopColor="#38BDF8" stopOpacity="0.30" />
              <Stop offset="35%" stopColor="#6366F1" stopOpacity="0.18" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={440} fill="url(#serviceAmbientGlow)" />
        </Svg>
      </View>

      {/* Scrollable Screen Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: Math.max(insets.top, Platform.OS === 'ios' ? 14 : 10),
            paddingBottom: Math.max(insets.bottom + 120, 140),
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* ============================================================ */}
        {/* 1. HEADER: Back Button + Neon Orange Wrench + Title + (+)    */}
        {/* ============================================================ */}
        <View style={styles.header}>
          {/* Glass Back Button */}
          <TouchableOpacity
            style={styles.headerSquareBtn}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={20} color="#F8FAFC" />
          </TouchableOpacity>

          {/* Center Title & Neon Orange Badge */}
          <View style={styles.headerCenterRow}>
            <View style={styles.orangeWrenchBadge}>
              <Ionicons name="construct" size={20} color="#FB923C" />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Service & Maintenance</Text>
              <Text style={styles.headerSubtitle}>
                Toyota Camry <Text style={{ color: '#38BDF8' }}>•</Text> 2024
              </Text>
            </View>
          </View>

          {/* Add (+) Action Button */}
          <TouchableOpacity
            style={[styles.headerSquareBtn, styles.headerAddBtn]}
            onPress={() => setAddModalVisible(true)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add service"
          >
            <Ionicons name="add" size={22} color="#FB923C" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* 2. VEHICLE CONTEXT CARD (Toyota Camry)                       */}
        {/* ============================================================ */}
        <View style={styles.vehicleContextCard}>
          {/* Left: Camry Thumbnail */}
          <View style={styles.camryImageWrapper}>
            <Image
              source={{ uri: CAMRY_IMAGE }}
              style={styles.camryImage}
              resizeMode="cover"
            />
          </View>

          {/* Center: Details */}
          <View style={styles.vehicleContextCenter}>
            <Text style={styles.vehicleContextTitle}>Toyota Camry</Text>
            <Text style={styles.vehicleContextSpecs}>2024 • Petrol • Automatic</Text>
            <View style={styles.primaryPill}>
              <Text style={styles.primaryPillText}>Primary</Text>
            </View>
          </View>

          {/* Right: Odometer Badge */}
          <View style={styles.vehicleContextRight}>
            <View style={styles.contextCarBadge}>
              <Ionicons name="car" size={18} color="#38BDF8" />
            </View>
            <Text style={styles.contextOdometerVal}>24,580 km</Text>
            <Text style={styles.contextOdometerLabel}>Current Odometer</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 3. SERVICE OVERVIEW (4 Columns)                              */}
        {/* ============================================================ */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewSectionTitle}>Service Overview</Text>

          <View style={styles.overviewMetricsRow}>
            {/* Col 1: 5 Services (Orange) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(251, 146, 60, 0.15)', borderColor: 'rgba(251, 146, 60, 0.35)' }]}>
                <Ionicons name="construct" size={16} color="#FB923C" />
              </View>
              <Text style={styles.overviewMetricValue}>5</Text>
              <Text style={styles.overviewMetricLabel}>Services</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 2: ₹18,750 Total Spent (Purple) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)', borderColor: 'rgba(168, 85, 247, 0.35)' }]}>
                <Ionicons name="cash" size={16} color="#C084FC" />
              </View>
              <Text style={styles.overviewMetricValue}>₹18,750</Text>
              <Text style={styles.overviewMetricLabel}>Total Spent</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 3: 1 Due Soon (Orange) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(251, 146, 60, 0.15)', borderColor: 'rgba(251, 146, 60, 0.35)' }]}>
                <Ionicons name="calendar" size={16} color="#FB923C" />
              </View>
              <Text style={styles.overviewMetricValue}>1</Text>
              <Text style={styles.overviewMetricLabel}>Due Soon</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 4: 4 Completed (Green) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)', borderColor: 'rgba(52, 211, 153, 0.35)' }]}>
                <Ionicons name="checkmark-circle" size={16} color="#34D399" />
              </View>
              <Text style={styles.overviewMetricValue}>4</Text>
              <Text style={styles.overviewMetricLabel}>Completed</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 4. NEEDS ATTENTION CARD (Primary Maintenance Warning)        */}
        {/* ============================================================ */}
        <View style={styles.needsAttentionCard}>
          <View style={styles.needsAttentionHeaderRow}>
            {/* Left Info */}
            <View style={{ flex: 1 }}>
              <Text style={styles.needsAttentionTag}>Needs Attention</Text>
              <Text style={styles.needsAttentionTitle}>Oil Change</Text>
              <Text style={styles.needsAttentionSubtitle}>Toyota Service Center</Text>
              <View style={styles.dueSoonPill}>
                <Text style={styles.dueSoonPillText}>Due Soon</Text>
              </View>
            </View>

            {/* Center: Glowing Orange Wrench Badge */}
            <View style={styles.orangeGlowingWrenchCircle}>
              <Ionicons name="construct" size={24} color="#FB923C" />
            </View>

            {/* Right: Km & Schedule */}
            <View style={styles.needsAttentionRight}>
              <Text style={styles.dueKmText}>
                Due in <Text style={{ color: '#FB923C', fontWeight: '700' }}>1,420</Text> km
              </Text>
              <Text style={styles.dueDaysText}>or 12 days</Text>
              <View style={styles.orangeProgressBarTrack}>
                <View style={styles.orangeProgressBarFill} />
              </View>
              <Text style={styles.intervalText}>Recommended service interval</Text>
              <TouchableOpacity
                onPress={() => setScheduleModalVisible(true)}
                activeOpacity={0.7}
                style={styles.scheduleActionBtn}
              >
                <Text style={styles.scheduleActionText}>Schedule Service →</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 5. SERVICE CATEGORIES (2x2 Grid)                             */}
        {/* ============================================================ */}
        <View style={styles.categoriesCard}>
          <Text style={styles.categoriesSectionTitle}>Service Categories</Text>

          <View style={styles.categoriesGrid}>
            {/* Card 1: Regular Service (Blue) */}
            <TouchableOpacity
              style={styles.categoryTile}
              onPress={() => {
                setActiveFilter('Maintenance');
                showToast('Filtered by Regular Service', 'info');
              }}
              activeOpacity={0.7}
            >
              <View style={[styles.categoryIconCircle, { backgroundColor: 'rgba(56, 189, 248, 0.15)', borderColor: 'rgba(56, 189, 248, 0.35)' }]}>
                <Ionicons name="car" size={18} color="#38BDF8" />
              </View>
              <View style={styles.categoryTextCol}>
                <Text style={styles.categoryTileTitle}>Regular Service</Text>
                <Text style={styles.categoryTileDesc}>Oil, filters, fluids</Text>
              </View>
            </TouchableOpacity>

            {/* Card 2: Repairs (Orange) */}
            <TouchableOpacity
              style={styles.categoryTile}
              onPress={() => {
                setActiveFilter('Repairs');
                showToast('Filtered by Repairs', 'info');
              }}
              activeOpacity={0.7}
            >
              <View style={[styles.categoryIconCircle, { backgroundColor: 'rgba(251, 146, 60, 0.15)', borderColor: 'rgba(251, 146, 60, 0.35)' }]}>
                <Ionicons name="construct" size={18} color="#FB923C" />
              </View>
              <View style={styles.categoryTextCol}>
                <Text style={styles.categoryTileTitle}>Repairs</Text>
                <Text style={styles.categoryTileDesc}>Mechanical repairs</Text>
              </View>
            </TouchableOpacity>

            {/* Card 3: Tires (Purple) */}
            <TouchableOpacity
              style={styles.categoryTile}
              onPress={() => {
                setSearchQuery('Tire');
                showToast('Filtered by Tires', 'info');
              }}
              activeOpacity={0.7}
            >
              <View style={[styles.categoryIconCircle, { backgroundColor: 'rgba(168, 85, 247, 0.15)', borderColor: 'rgba(168, 85, 247, 0.35)' }]}>
                <Ionicons name="disc" size={18} color="#C084FC" />
              </View>
              <View style={styles.categoryTextCol}>
                <Text style={styles.categoryTileTitle}>Tires</Text>
                <Text style={styles.categoryTileDesc}>Rotation & replacement</Text>
              </View>
            </TouchableOpacity>

            {/* Card 4: Inspection (Green) */}
            <TouchableOpacity
              style={styles.categoryTile}
              onPress={() => {
                setSearchQuery('Inspection');
                showToast('Filtered by Inspection', 'info');
              }}
              activeOpacity={0.7}
            >
              <View style={[styles.categoryIconCircle, { backgroundColor: 'rgba(52, 211, 153, 0.15)', borderColor: 'rgba(52, 211, 153, 0.35)' }]}>
                <Ionicons name="shield-checkmark" size={18} color="#34D399" />
              </View>
              <View style={styles.categoryTextCol}>
                <Text style={styles.categoryTileTitle}>Inspection</Text>
                <Text style={styles.categoryTileDesc}>Vehicle inspection</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 6. SEARCH + FILTER ROW                                       */}
        {/* ============================================================ */}
        <View style={styles.searchFilterRow}>
          {/* Search Input */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={16} color="#64748B" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search service records..."
              placeholderTextColor="#64748B"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Ionicons name="close-circle" size={16} color="#64748B" />
              </TouchableOpacity>
            )}
          </View>

          {/* Filter Button */}
          <TouchableOpacity
            style={styles.filterBtn}
            onPress={() => {
              setActiveFilter(activeFilter === 'All' ? 'Due Soon' : 'All');
              showToast('Toggled filter view', 'info');
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="funnel-outline" size={15} color="#F8FAFC" />
            <Text style={styles.filterBtnText}>Filters</Text>
            <View style={styles.filterBadgeCircle}>
              <Text style={styles.filterBadgeText}>1</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* 7. FILTER CHIPS ROW                                          */}
        {/* ============================================================ */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterChipsScroll}
          contentContainerStyle={styles.filterChipsContent}
        >
          {FILTER_CHIPS.map((chip) => {
            const isActive = activeFilter === chip;
            return (
              <TouchableOpacity
                key={chip}
                style={[
                  styles.filterChip,
                  isActive ? styles.filterChipActive : styles.filterChipInactive,
                ]}
                onPress={() => setActiveFilter(chip)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isActive ? styles.filterChipTextActive : styles.filterChipTextInactive,
                  ]}
                >
                  {chip}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ============================================================ */}
        {/* 8. SERVICE HISTORY SECTION                                   */}
        {/* ============================================================ */}
        <View style={styles.historyHeaderRow}>
          <Text style={styles.historySectionTitle}>Service History</Text>
          <TouchableOpacity
            onPress={() => {
              setActiveFilter('All');
              setSearchQuery('');
              showToast('Showing all 5 records', 'info');
            }}
            activeOpacity={0.7}
          >
            <Text style={styles.historyRecordsLink}>{filteredRecords.length} records →</Text>
          </TouchableOpacity>
        </View>

        {/* 5-Row Continuous Glass Card */}
        <View style={styles.historyContinuousCard}>
          {filteredRecords.map((item, index) => {
            const isLast = index === filteredRecords.length - 1;

            return (
              <React.Fragment key={item.id}>
                <TouchableOpacity
                  style={styles.historyRow}
                  onPress={() => setSelectedRecord(item)}
                  activeOpacity={0.7}
                >
                  {/* Left: Circular Neon Icon Badge */}
                  <View style={[styles.historyIconBadge, { backgroundColor: item.badgeBg, borderColor: item.badgeBorder }]}>
                    <Ionicons name={item.icon} size={18} color={item.iconColor} />
                  </View>

                  {/* Center: Title + Subtitle */}
                  <View style={styles.historyCenterCol}>
                    <Text style={styles.historyName}>{item.name}</Text>
                    <Text style={styles.historySub}>
                      {item.date} <Text style={{ color: '#64748B' }}>•</Text> {item.center}
                    </Text>
                  </View>

                  {/* Right: Cost + Completed Pill + Chevron */}
                  <View style={styles.historyRightGroup}>
                    <Text style={styles.historyCost}>{item.costFormatted}</Text>
                    <View style={styles.completedPill}>
                      <Text style={styles.completedPillText}>{item.status}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color="#64748B" />
                  </View>
                </TouchableOpacity>

                {!isLast && <View style={styles.historyDivider} />}
              </React.Fragment>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* 9. SERVICE STATISTICS (2 Equal Cards Side-by-Side)           */}
        {/* ============================================================ */}
        <View style={styles.statsRow}>
          {/* Card 1: Total Service Cost */}
          <View style={styles.statCard}>
            <View style={[styles.statIconCircle, { backgroundColor: 'rgba(168, 85, 247, 0.15)', borderColor: 'rgba(168, 85, 247, 0.35)' }]}>
              <Ionicons name="construct" size={18} color="#C084FC" />
            </View>
            <Text style={styles.statLabel}>Total Service Cost</Text>
            <Text style={styles.statValue}>₹18,750</Text>
            <Text style={styles.statSublabel}>5 completed services</Text>

            {/* Subtle Vehicle Silhouette SVG */}
            <View style={styles.statSilhouetteContainer} pointerEvents="none">
              <Ionicons name="car-sport" size={48} color="rgba(255, 255, 255, 0.04)" />
            </View>
          </View>

          {/* Card 2: Average Service Cost */}
          <View style={styles.statCard}>
            <View style={[styles.statIconCircle, { backgroundColor: 'rgba(34, 211, 238, 0.15)', borderColor: 'rgba(34, 211, 238, 0.35)' }]}>
              <Ionicons name="stats-chart" size={18} color="#22D3EE" />
            </View>
            <Text style={styles.statLabel}>Average Service Cost</Text>
            <Text style={styles.statValue}>₹3,750</Text>
            <Text style={styles.statSublabel}>per service</Text>

            {/* Sparkline Graphic */}
            <View style={styles.statSparklineContainer} pointerEvents="none">
              <Svg width={80} height={24}>
                <Path
                  d="M0,18 Q20,6 40,14 T80,4"
                  fill="none"
                  stroke="#22D3EE"
                  strokeWidth={2}
                  strokeOpacity={0.4}
                />
              </Svg>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 10. MAINTENANCE SCHEDULE (Timeline List)                     */}
        {/* ============================================================ */}
        <View style={styles.maintenanceCard}>
          <Text style={styles.maintenanceHeading}>Maintenance Schedule</Text>

          {/* Item 1: Oil Change (Orange dot) */}
          <TouchableOpacity
            style={styles.maintenanceRow}
            onPress={() =>
              setMaintenanceItemModal({
                visible: true,
                title: 'Oil Change',
                dueText: 'Due in 1,420 km or 12 days',
              })
            }
            activeOpacity={0.7}
          >
            <View style={[styles.timelineDot, { backgroundColor: '#FB923C' }]} />
            <View style={styles.maintenanceCenter}>
              <Text style={styles.maintenanceTitle}>Oil Change</Text>
              <Text style={styles.maintenanceSub}>Due in 1,420 km</Text>
            </View>
            <View style={styles.maintenanceRight}>
              <Text style={styles.dueSoonText}>Due Soon</Text>
              <Ionicons name="chevron-forward" size={16} color="#64748B" />
            </View>
          </TouchableOpacity>

          <View style={styles.maintenanceDivider} />

          {/* Item 2: Tire Rotation (Blue dot) */}
          <TouchableOpacity
            style={styles.maintenanceRow}
            onPress={() =>
              setMaintenanceItemModal({
                visible: true,
                title: 'Tire Rotation',
                dueText: 'Due in 3,500 km',
              })
            }
            activeOpacity={0.7}
          >
            <View style={[styles.timelineDot, { backgroundColor: '#38BDF8' }]} />
            <View style={styles.maintenanceCenter}>
              <Text style={styles.maintenanceTitle}>Tire Rotation</Text>
              <Text style={styles.maintenanceSub}>Due in 3,500 km</Text>
            </View>
            <View style={styles.maintenanceRight}>
              <Text style={styles.upcomingText}>Upcoming</Text>
              <Ionicons name="chevron-forward" size={16} color="#64748B" />
            </View>
          </TouchableOpacity>

          <View style={styles.maintenanceDivider} />

          {/* Item 3: Brake Inspection (Blue dot) */}
          <TouchableOpacity
            style={styles.maintenanceRow}
            onPress={() =>
              setMaintenanceItemModal({
                visible: true,
                title: 'Brake Inspection',
                dueText: 'Due in 5,000 km',
              })
            }
            activeOpacity={0.7}
          >
            <View style={[styles.timelineDot, { backgroundColor: '#38BDF8' }]} />
            <View style={styles.maintenanceCenter}>
              <Text style={styles.maintenanceTitle}>Brake Inspection</Text>
              <Text style={styles.maintenanceSub}>Due in 5,000 km</Text>
            </View>
            <View style={styles.maintenanceRight}>
              <Text style={styles.upcomingText}>Upcoming</Text>
              <Ionicons name="chevron-forward" size={16} color="#64748B" />
            </View>
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* 11. QUICK ACTIONS (4 Equal Cards)                            */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.quickActionsHeading}>Quick Actions</Text>

          <View style={styles.quickActionsRow}>
            {/* 1. Add Service (Orange) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setAddModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(251, 146, 60, 0.15)' }]}>
                <Ionicons name="add" size={18} color="#FB923C" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Add Service</Text>
            </TouchableOpacity>

            {/* 2. Schedule Service (Blue) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setScheduleModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="calendar-outline" size={18} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Schedule Service</Text>
            </TouchableOpacity>

            {/* 3. Service Report (Purple) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setReportModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="document-text-outline" size={18} color="#C084FC" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Service Report</Text>
            </TouchableOpacity>

            {/* 4. Service History (Cyan) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => {
                setActiveFilter('All');
                setSearchQuery('');
                showToast('Resetting filters to full Service History', 'info');
              }}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="time-outline" size={18} color="#22D3EE" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Service History</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* =====================================================================
          INTERACTIVE MODALS & BOTTOM SHEETS
      ====================================================================== */}

      {/* 1. Service Details Modal */}
      <Modal
        visible={!!selectedRecord}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedRecord(null)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setSelectedRecord(null)}
        >
          <View style={styles.modalCard}>
            {selectedRecord && (
              <>
                <View style={styles.modalHandle} />
                <View style={styles.modalHeaderRow}>
                  <View style={[styles.historyIconBadge, { backgroundColor: selectedRecord.badgeBg, borderColor: selectedRecord.badgeBorder }]}>
                    <Ionicons name={selectedRecord.icon} size={20} color={selectedRecord.iconColor} />
                  </View>
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.modalTitle}>{selectedRecord.name}</Text>
                    <Text style={styles.modalSub}>{selectedRecord.center}</Text>
                  </View>
                  <Text style={styles.modalCost}>{selectedRecord.costFormatted}</Text>
                </View>

                {/* Details Breakdown */}
                <View style={styles.modalDetailsBox}>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Date</Text>
                    <Text style={styles.modalDetailVal}>{selectedRecord.date}</Text>
                  </View>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Odometer</Text>
                    <Text style={styles.modalDetailVal}>{selectedRecord.odometer || '24,580 km'}</Text>
                  </View>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Category</Text>
                    <Text style={[styles.modalDetailVal, { color: '#38BDF8' }]}>{selectedRecord.category}</Text>
                  </View>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Status</Text>
                    <Text style={[styles.modalDetailVal, { color: '#34D399' }]}>{selectedRecord.status}</Text>
                  </View>
                  {selectedRecord.notes && (
                    <View style={{ marginTop: 4 }}>
                      <Text style={styles.modalDetailLabel}>Notes</Text>
                      <Text style={[styles.modalDetailVal, { fontWeight: '400', marginTop: 2 }]}>{selectedRecord.notes}</Text>
                    </View>
                  )}
                </View>

                {/* Action Buttons */}
                <View style={styles.modalActionButtonsRow}>
                  <TouchableOpacity
                    style={styles.modalPrimaryBtn}
                    onPress={() => {
                      setSelectedRecord(null);
                      showToast(`Service record ${selectedRecord.name} updated`, 'success');
                    }}
                  >
                    <Ionicons name="create-outline" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                    <Text style={styles.modalPrimaryBtnText}>Edit Record</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.modalDeleteBtn}
                    onPress={() => handleDeleteRecord(selectedRecord.id)}
                  >
                    <Ionicons name="trash-outline" size={18} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 2. Add Service Modal */}
      <Modal
        visible={addModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setAddModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setAddModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalHeading}>Add Service Record</Text>

            {/* Category Selector */}
            <Text style={styles.inputLabel}>Category</Text>
            <View style={styles.categoryChipRow}>
              {(['Regular Service', 'Repairs', 'Tires', 'Inspection'] as const).map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.catChip,
                    newServiceCategory === cat && styles.catChipActive,
                  ]}
                  onPress={() => {
                    setNewServiceCategory(cat);
                    if (!newServiceName) setNewServiceName(cat === 'Regular Service' ? 'Full Service' : cat);
                  }}
                >
                  <Text style={[styles.catChipText, newServiceCategory === cat && styles.catChipTextActive]}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.inputLabel}>Service Name</Text>
            <TextInput
              style={styles.modalInput}
              value={newServiceName}
              onChangeText={setNewServiceName}
              placeholder="e.g. Oil Change & Filter"
              placeholderTextColor="#64748B"
            />

            <Text style={styles.inputLabel}>Service Center</Text>
            <TextInput
              style={styles.modalInput}
              value={newServiceCenter}
              onChangeText={setNewServiceCenter}
              placeholder="e.g. Toyota Service Center"
              placeholderTextColor="#64748B"
            />

            <Text style={styles.inputLabel}>Total Cost (₹)</Text>
            <TextInput
              style={styles.modalInput}
              value={newServiceCost}
              onChangeText={setNewServiceCost}
              placeholder="e.g. 3,200"
              placeholderTextColor="#64748B"
              keyboardType="numeric"
            />

            <TouchableOpacity style={styles.saveModalBtn} onPress={handleAddServiceRecord}>
              <Text style={styles.saveModalBtnText}>Save Service Record</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 3. Schedule Service Modal */}
      <Modal
        visible={scheduleModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setScheduleModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setScheduleModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalHeading}>Schedule Service</Text>
            <Text style={styles.modalSubText}>
              Book an appointment with an authorized Toyota Service Center for your next scheduled Oil Change.
            </Text>
            <TouchableOpacity
              style={styles.saveModalBtn}
              onPress={() => {
                setScheduleModalVisible(false);
                showToast('Appointment booked for Sep 05, 2025 at Toyota Service Center', 'success');
              }}
            >
              <Ionicons name="calendar" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.saveModalBtnText}>Book Appointment (Sep 05)</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 4. Service Report Modal */}
      <Modal
        visible={reportModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setReportModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setReportModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalHeading}>Service & Maintenance Report</Text>
            <Text style={styles.modalSubText}>
              Generate a verified PDF maintenance history report for Toyota Camry (5 records • ₹18,750 total cost).
            </Text>
            <TouchableOpacity
              style={styles.saveModalBtn}
              onPress={() => {
                setReportModalVisible(false);
                showToast('PDF Maintenance Report exported', 'success');
              }}
            >
              <Ionicons name="download-outline" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.saveModalBtnText}>Export PDF Report</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 5. Maintenance Item Modal */}
      <Modal
        visible={maintenanceItemModal.visible}
        transparent
        animationType="fade"
        onRequestClose={() => setMaintenanceItemModal({ ...maintenanceItemModal, visible: false })}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setMaintenanceItemModal({ ...maintenanceItemModal, visible: false })}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalHeading}>{maintenanceItemModal.title}</Text>
            <Text style={styles.modalSubText}>
              {maintenanceItemModal.dueText}. Maintenance interval recommended every 10,000 km or 6 months.
            </Text>
            <TouchableOpacity
              style={styles.saveModalBtn}
              onPress={() => {
                setMaintenanceItemModal({ ...maintenanceItemModal, visible: false });
                setScheduleModalVisible(true);
              }}
            >
              <Text style={styles.saveModalBtnText}>Schedule this Item</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020409',
  },
  ambientGlowContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    height: 440,
    zIndex: 0,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  headerSquareBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerAddBtn: {
    borderColor: 'rgba(251, 146, 60, 0.35)',
  },
  headerCenterRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  orangeWrenchBadge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(251, 146, 60, 0.18)',
    borderWidth: 1.5,
    borderColor: '#FB923C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  headerTextWrapper: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 1,
  },
  vehicleContextCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    padding: 12,
    marginBottom: 14,
  },
  camryImageWrapper: {
    width: 100,
    height: 56,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#070D18',
    marginRight: 12,
  },
  camryImage: {
    width: '100%',
    height: '100%',
  },
  vehicleContextCenter: {
    flex: 1,
  },
  vehicleContextTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  vehicleContextSpecs: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  primaryPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.40)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
  },
  primaryPillText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#38BDF8',
  },
  vehicleContextRight: {
    alignItems: 'center',
    marginLeft: 8,
  },
  contextCarBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  contextOdometerVal: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  contextOdometerLabel: {
    fontSize: 9,
    color: '#94A3B8',
  },
  overviewCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  overviewSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 12,
  },
  overviewMetricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overviewMetricCol: {
    flex: 1,
    alignItems: 'center',
  },
  overviewIconBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  overviewMetricValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  overviewMetricLabel: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 2,
    textAlign: 'center',
  },
  overviewDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  needsAttentionCard: {
    backgroundColor: 'rgba(20, 14, 14, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.35)',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  needsAttentionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  needsAttentionTag: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FB923C',
  },
  needsAttentionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
    marginTop: 2,
  },
  needsAttentionSubtitle: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  dueSoonPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(249, 115, 22, 0.20)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
  },
  dueSoonPillText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FB923C',
  },
  orangeGlowingWrenchCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    borderWidth: 1.5,
    borderColor: '#FB923C',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  needsAttentionRight: {
    alignItems: 'flex-end',
    flex: 1,
  },
  dueKmText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  dueDaysText: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  orangeProgressBarTrack: {
    width: 80,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#334155',
    marginTop: 6,
    overflow: 'hidden',
  },
  orangeProgressBarFill: {
    width: '65%',
    height: '100%',
    backgroundColor: '#FB923C',
  },
  intervalText: {
    fontSize: 9,
    color: '#64748B',
    marginTop: 4,
  },
  scheduleActionBtn: {
    marginTop: 4,
  },
  scheduleActionText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FB923C',
  },
  categoriesCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  categoriesSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 10,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryTile: {
    width: '48.5%',
    backgroundColor: 'rgba(2, 6, 23, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  categoryTextCol: {
    flex: 1,
  },
  categoryTileTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  categoryTileDesc: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 1,
  },
  searchFilterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  searchContainer: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#F8FAFC',
    padding: 0,
  },
  filterBtn: {
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 6,
  },
  filterBtnText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#F8FAFC',
  },
  filterBadgeCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#0284C7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  filterChipsScroll: {
    marginBottom: 14,
  },
  filterChipsContent: {
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterChipActive: {
    backgroundColor: 'rgba(14, 165, 233, 0.15)',
    borderWidth: 1,
    borderColor: '#38BDF8',
  },
  filterChipInactive: {
    backgroundColor: 'rgba(15, 23, 42, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  filterChipText: {
    fontSize: 12,
  },
  filterChipTextActive: {
    fontWeight: '600',
    color: '#38BDF8',
  },
  filterChipTextInactive: {
    fontWeight: '500',
    color: '#94A3B8',
  },
  historyHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  historySectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  historyRecordsLink: {
    fontSize: 12,
    fontWeight: '600',
    color: '#38BDF8',
  },
  historyContinuousCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    marginBottom: 14,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  historyIconBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  historyCenterCol: {
    flex: 1,
  },
  historyName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  historySub: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  historyRightGroup: {
    alignItems: 'flex-end',
    gap: 4,
  },
  historyCost: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  completedPill: {
    backgroundColor: 'rgba(52, 211, 153, 0.12)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  completedPillText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#34D399',
  },
  historyDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginHorizontal: 14,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  statIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 11,
    color: '#94A3B8',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    marginTop: 2,
  },
  statSublabel: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 1,
  },
  statSilhouetteContainer: {
    position: 'absolute',
    right: -4,
    bottom: -6,
  },
  statSparklineContainer: {
    position: 'absolute',
    right: 8,
    bottom: 8,
  },
  maintenanceCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  maintenanceHeading: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 12,
  },
  maintenanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  maintenanceCenter: {
    flex: 1,
  },
  maintenanceTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  maintenanceSub: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  maintenanceRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dueSoonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FB923C',
  },
  upcomingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#38BDF8',
  },
  maintenanceDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  quickActionsSection: {
    marginBottom: 10,
  },
  quickActionsHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 10,
  },
  quickActionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  quickActionLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#F8FAFC',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: '#0B1320',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    padding: 20,
    paddingBottom: 36,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.20)',
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  modalSub: {
    fontSize: 12,
    color: '#94A3B8',
  },
  modalCost: {
    fontSize: 16,
    fontWeight: '700',
    color: '#34D399',
  },
  modalDetailsBox: {
    backgroundColor: 'rgba(2, 6, 23, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },
  modalDetailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalDetailLabel: {
    fontSize: 12,
    color: '#94A3B8',
  },
  modalDetailVal: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  modalActionButtonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modalPrimaryBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#0284C7',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalPrimaryBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  modalDeleteBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 8,
  },
  modalSubText: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 16,
    lineHeight: 18,
  },
  inputLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 10,
    marginBottom: 4,
  },
  categoryChipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 6,
  },
  catChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(15, 23, 42, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  catChipActive: {
    backgroundColor: 'rgba(251, 146, 60, 0.15)',
    borderColor: '#FB923C',
  },
  catChipText: {
    fontSize: 11,
    color: '#94A3B8',
  },
  catChipTextActive: {
    color: '#FB923C',
    fontWeight: '600',
  },
  modalInput: {
    height: 44,
    borderRadius: 10,
    backgroundColor: 'rgba(2, 6, 23, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 12,
    fontSize: 13,
    color: '#F8FAFC',
  },
  saveModalBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#0284C7',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  saveModalBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
