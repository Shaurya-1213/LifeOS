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
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Rect,
} from 'react-native-svg';

import { useVehicles } from '../api/hooks';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

// Reference Vehicle Models matching UI-30 visual specification
interface IVehicleItem {
  id: string;
  name: string;
  year: number;
  type: 'Sedan' | 'Scooter' | 'SUV' | 'Bike';
  fuel: string;
  transmission?: string;
  odometer: string;
  odometerNumeric: number;
  fuelLevel: string;
  fuelPercentage: number;
  status: 'Active' | 'Inactive';
  isPrimary: boolean;
  image: string;
  nextServiceKm?: string;
  nextServiceDays?: string;
  serviceType?: string;
}

const INITIAL_VEHICLES: IVehicleItem[] = [
  {
    id: 'veh_camry',
    name: 'Toyota Camry',
    year: 2024,
    type: 'Sedan',
    fuel: 'Petrol',
    transmission: 'Automatic',
    odometer: '24,580 km',
    odometerNumeric: 24580,
    fuelLevel: '68%',
    fuelPercentage: 68,
    status: 'Active',
    isPrimary: true,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&auto=format&fit=crop&q=80',
    nextServiceKm: '1,420 km',
    nextServiceDays: '12 days',
    serviceType: 'Oil Change',
  },
  {
    id: 'veh_activa',
    name: 'Honda Activa 6G',
    year: 2024,
    type: 'Scooter',
    fuel: 'Petrol',
    odometer: '8,420 km',
    odometerNumeric: 8420,
    fuelLevel: '54%',
    fuelPercentage: 54,
    status: 'Active',
    isPrimary: false,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=300&auto=format&fit=crop&q=80',
  },
];

const FILTER_CHIPS = ['All', 'Cars', 'Bikes', 'Active', 'Inactive'] as const;

export function VehicleListScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { data: _backendVehicles } = useVehicles();
  const showToast = useToastStore((s) => s.showToast);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [isCamryFavorite, setIsCamryFavorite] = useState(false);

  // Filtered vehicles list
  const filteredVehicles = useMemo(() => {
    return INITIAL_VEHICLES.filter((v) => {
      // 1. Search Query
      const matchesSearch =
        searchQuery.trim() === '' ||
        v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.fuel.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.odometer.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      // 2. Chip Filter
      if (activeFilter === 'All') return true;
      if (activeFilter === 'Cars') return v.type === 'Sedan' || v.type === 'SUV';
      if (activeFilter === 'Bikes') return v.type === 'Scooter' || v.type === 'Bike';
      if (activeFilter === 'Active') return v.status === 'Active';
      if (activeFilter === 'Inactive') return v.status === 'Inactive';

      return true;
    });
  }, [searchQuery, activeFilter]);

  const handleToggleFavorite = () => {
    const nextState = !isCamryFavorite;
    setIsCamryFavorite(nextState);
    showToast(
      nextState ? 'Toyota Camry marked as favorite' : 'Removed from favorites',
      'info'
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow (Cyan / Indigo glow in upper right) */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={440}>
          <Defs>
            <SvgLinearGradient id="garageAmbientGlow" x1="0.80" y1="0" x2="0.95" y2="0.90">
              <Stop offset="0%" stopColor="#0369A1" stopOpacity="0.45" />
              <Stop offset="45%" stopColor="#1E1B4B" stopOpacity="0.22" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={440} fill="url(#garageAmbientGlow)" />
        </Svg>
      </View>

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
        {/* 1. HEADER: Back Button + Neon Car Badge + Title + (+) Button */}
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
            <Ionicons name="chevron-back" size={22} color="#F5F7FF" />
          </TouchableOpacity>

          {/* Center Header Details */}
          <View style={styles.headerCenterRow}>
            <View style={styles.carBadgeContainer}>
              <Ionicons name="car" size={20} color="#38BDF8" />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Vehicles</Text>
              <Text style={styles.headerSubtitle}>Your garage</Text>
            </View>
          </View>

          {/* Add (+) Button */}
          <TouchableOpacity
            style={[styles.headerSquareBtn, styles.headerAddBtn]}
            onPress={() => navigation.navigate('AddEditVehicle')}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add vehicle"
          >
            <Ionicons name="add" size={24} color="#38BDF8" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* 2. MY GARAGE CARD (4 Columns)                                */}
        {/* ============================================================ */}
        <View style={styles.garageCard}>
          <Text style={styles.garageSectionTitle}>My Garage</Text>

          <View style={styles.garageMetricsRow}>
            {/* Col 1: 2 Vehicles */}
            <View style={styles.garageMetricCol}>
              <View style={[styles.garageIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="car" size={14} color="#38BDF8" />
              </View>
              <Text style={styles.garageValueText}>2</Text>
              <Text style={styles.garageLabelText}>Vehicles</Text>
            </View>

            <View style={styles.garageMetricDivider} />

            {/* Col 2: 1 Primary */}
            <View style={styles.garageMetricCol}>
              <View style={[styles.garageIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="shield-checkmark" size={14} color="#C084FC" />
              </View>
              <Text style={styles.garageValueText}>1</Text>
              <Text style={styles.garageLabelText}>Primary</Text>
            </View>

            <View style={styles.garageMetricDivider} />

            {/* Col 3: 33,000 km Total Distance */}
            <View style={styles.garageMetricCol}>
              <View style={[styles.garageIconBadge, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="speedometer-outline" size={14} color="#22D3EE" />
              </View>
              <Text style={styles.garageValueText}>33,000 <Text style={styles.garageUnitText}>km</Text></Text>
              <Text style={styles.garageLabelText}>Total Distance</Text>
            </View>

            <View style={styles.garageMetricDivider} />

            {/* Col 4: 1 Service Due */}
            <View style={styles.garageMetricCol}>
              <View style={[styles.garageIconBadge, { backgroundColor: 'rgba(249, 115, 22, 0.15)' }]}>
                <Ionicons name="construct" size={14} color="#FB923C" />
              </View>
              <Text style={styles.garageValueText}>1</Text>
              <Text style={styles.garageLabelText}>Service Due</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 3. SEARCH BAR                                                */}
        {/* ============================================================ */}
        <View style={styles.searchBarContainer}>
          <Ionicons name="search-outline" size={16} color="#94A3B8" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.searchTextInput}
            placeholder="Search vehicles..."
            placeholderTextColor="#64748B"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Ionicons name="close-circle" size={16} color="#94A3B8" />
            </TouchableOpacity>
          )}
        </View>

        {/* ============================================================ */}
        {/* 4. FILTER CHIPS (5 Chips in a Row)                           */}
        {/* ============================================================ */}
        <View style={styles.filterChipsRow}>
          {FILTER_CHIPS.map((chip) => {
            const isActive = activeFilter === chip;
            return (
              <TouchableOpacity
                key={chip}
                style={[styles.filterChip, isActive && styles.filterChipActive]}
                onPress={() => setActiveFilter(chip)}
                activeOpacity={0.7}
              >
                <Text style={[styles.filterChipText, isActive && styles.filterChipTextActive]}>
                  {chip}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* 5. PRIMARY VEHICLE HERO CARD (Toyota Camry)                  */}
        {/* ============================================================ */}
        <TouchableOpacity
          style={styles.heroCard}
          onPress={() => navigation.navigate('VehicleDetails', { id: 'veh_camry' })}
          activeOpacity={0.88}
        >
          {/* Top Section */}
          <View style={styles.heroTopRow}>
            {/* Left Info Column */}
            <View style={styles.heroLeftInfo}>
              <Text style={styles.heroPrimarySubtitle}>Primary Vehicle</Text>
              <Text style={styles.heroCarTitle}>Toyota Camry</Text>
              <Text style={styles.heroCarSpecs}>2024  •  Sedan  •  Petrol</Text>

              {/* Status Row */}
              <View style={styles.heroStatusRow}>
                <View style={styles.heroPrimaryPill}>
                  <Text style={styles.heroPrimaryPillText}>Primary</Text>
                </View>
                <View style={styles.heroActiveIndicator}>
                  <View style={styles.activeDot} />
                  <Text style={styles.activeText}>Active</Text>
                </View>
              </View>
            </View>

            {/* Right Side: Favorite Button & Integrated Car Image */}
            <View style={styles.heroRightImageWrapper}>
              {/* Favorite Heart Button */}
              <TouchableOpacity
                style={[
                  styles.heroFavButton,
                  isCamryFavorite && styles.heroFavButtonActive,
                ]}
                onPress={handleToggleFavorite}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={isCamryFavorite ? 'heart' : 'heart-outline'}
                  size={15}
                  color={isCamryFavorite ? '#F43F5E' : '#F5F7FF'}
                />
              </TouchableOpacity>

              {/* Car Image blending naturally into the night card */}
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&auto=format&fit=crop&q=80',
                }}
                style={styles.heroCarImage}
                resizeMode="cover"
              />
            </View>
          </View>

          {/* Bottom Metrics Strip (3 Visually Divided Columns) */}
          <View style={styles.heroMetricsStrip}>
            {/* Col 1: Odometer */}
            <View style={styles.heroMetricCol}>
              <View style={[styles.heroMetricIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="speedometer-outline" size={14} color="#38BDF8" />
              </View>
              <View>
                <Text style={styles.heroMetricVal}>24,580 <Text style={styles.heroMetricUnit}>km</Text></Text>
                <Text style={styles.heroMetricLbl}>Odometer</Text>
              </View>
            </View>

            <View style={styles.heroMetricDivider} />

            {/* Col 2: Fuel */}
            <View style={styles.heroMetricCol}>
              <View style={[styles.heroMetricIconBadge, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="water-outline" size={14} color="#22D3EE" />
              </View>
              <View>
                <Text style={styles.heroMetricVal}>68%</Text>
                <Text style={styles.heroMetricLbl}>Fuel</Text>
              </View>
            </View>

            <View style={styles.heroMetricDivider} />

            {/* Col 3: Next Service */}
            <View style={styles.heroMetricCol}>
              <View style={[styles.heroMetricIconBadge, { backgroundColor: 'rgba(249, 115, 22, 0.15)' }]}>
                <Ionicons name="construct" size={14} color="#FB923C" />
              </View>
              <View>
                <Text style={styles.heroMetricVal}>1,420 <Text style={styles.heroMetricUnit}>km</Text></Text>
                <Text style={styles.heroMetricLbl}>Next Service</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* ============================================================ */}
        {/* 6. MY VEHICLES SECTION HEADER & CONTINUOUS CARD              */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>My Vehicles</Text>
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.viewAllText}>View all  →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.vehiclesContinuousCard}>
          {filteredVehicles.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="car-outline" size={28} color="#64748B" style={{ marginBottom: 4 }} />
              <Text style={styles.emptyTitle}>No matching vehicles found</Text>
              <Text style={styles.emptySubtitle}>Try changing your search query or filter chip</Text>
            </View>
          ) : (
            filteredVehicles.map((veh, index) => {
              const isLast = index === filteredVehicles.length - 1;
              return (
                <View key={veh.id}>
                  <TouchableOpacity
                    style={styles.vehicleRow}
                    onPress={() => navigation.navigate('VehicleDetails', { id: veh.id })}
                    activeOpacity={0.7}
                  >
                    {/* Left Thumbnail */}
                    <Image
                      source={{ uri: veh.image }}
                      style={styles.vehicleThumbnail}
                      resizeMode="cover"
                    />

                    {/* Middle Details */}
                    <View style={styles.vehicleMiddleCol}>
                      {/* Name + Primary Pill */}
                      <View style={styles.vehicleTitleRow}>
                        <Text style={styles.vehicleNameText}>{veh.name}</Text>
                        {veh.isPrimary && (
                          <View style={styles.smallPrimaryPill}>
                            <Text style={styles.smallPrimaryPillText}>Primary</Text>
                          </View>
                        )}
                      </View>

                      {/* Specs */}
                      <Text style={styles.vehicleSpecsText}>
                        {veh.year} • {veh.type} • {veh.fuel}
                      </Text>

                      {/* Distance & Status */}
                      <View style={styles.vehicleMetaRow}>
                        <Text style={styles.vehicleOdoText}>{veh.odometer}</Text>
                        <View style={styles.inlineActiveDot} />
                        <Text style={styles.inlineActiveText}>Active</Text>
                      </View>
                    </View>

                    {/* Right Fuel */}
                    <View style={styles.vehicleFuelCol}>
                      <Text style={styles.vehicleFuelVal}>{veh.fuelLevel}</Text>
                      <Text style={styles.vehicleFuelLbl}>Fuel</Text>
                    </View>

                    {/* Chevron */}
                    <Ionicons name="chevron-forward" size={14} color="#64748B" style={{ marginLeft: 6 }} />
                  </TouchableOpacity>

                  {!isLast && <View style={styles.vehicleRowDivider} />}
                </View>
              );
            })
          )}
        </View>

        {/* ============================================================ */}
        {/* 7. TWO-COLUMN SECTION: Garage Health + Upcoming Service      */}
        {/* ============================================================ */}
        <View style={styles.twoColumnRow}>
          {/* Left: Garage Health Card */}
          <View style={styles.columnBlock}>
            <View style={styles.healthGlassCard}>
              <Text style={styles.columnCardTitle}>Garage Health</Text>

              {/* 4 Health Items Grid */}
              <View style={styles.healthGrid}>
                {/* Engine */}
                <View style={styles.healthGridItem}>
                  <View style={[styles.healthIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                    <Ionicons name="cog" size={14} color="#34D399" />
                  </View>
                  <Text style={styles.healthItemName}>Engine</Text>
                  <Text style={[styles.healthItemStatus, { color: '#34D399' }]}>Good</Text>
                </View>

                {/* Service */}
                <View style={styles.healthGridItem}>
                  <View style={[styles.healthIconBadge, { backgroundColor: 'rgba(249, 115, 22, 0.15)' }]}>
                    <Ionicons name="construct" size={14} color="#FB923C" />
                  </View>
                  <Text style={styles.healthItemName}>Service</Text>
                  <Text style={[styles.healthItemStatus, { color: '#FB923C' }]}>Due Soon</Text>
                </View>

                {/* Insurance */}
                <View style={styles.healthGridItem}>
                  <View style={[styles.healthIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                    <Ionicons name="shield-checkmark" size={14} color="#34D399" />
                  </View>
                  <Text style={styles.healthItemName}>Insurance</Text>
                  <Text style={[styles.healthItemStatus, { color: '#34D399' }]}>Valid</Text>
                </View>

                {/* Documents */}
                <View style={styles.healthGridItem}>
                  <View style={[styles.healthIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                    <Ionicons name="document-text" size={14} color="#34D399" />
                  </View>
                  <Text style={styles.healthItemName}>Documents</Text>
                  <Text style={[styles.healthItemStatus, { color: '#34D399' }]}>Valid</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Right: Upcoming Service Card */}
          <View style={styles.columnBlock}>
            <View style={styles.serviceGlassCard}>
              {/* Header with Title + Orange Wrench Badge */}
              <View style={styles.serviceHeaderRow}>
                <Text style={styles.columnCardTitle}>Upcoming Service</Text>
                <View style={styles.serviceOrangeBadge}>
                  <Ionicons name="construct" size={13} color="#FB923C" />
                </View>
              </View>

              {/* Vehicle & Service Type */}
              <Text style={styles.serviceCarName}>Toyota Camry</Text>
              <Text style={styles.serviceTypeName}>Oil Change</Text>

              {/* Distance / Days Row */}
              <View style={styles.serviceDueRow}>
                <Text style={styles.serviceDueKm}>1,420 <Text style={styles.serviceDueKmUnit}>km</Text></Text>
                <View style={styles.serviceDaysRight}>
                  <Text style={styles.serviceOrDaysText}>or 12 days</Text>
                  <View style={styles.dueSoonPill}>
                    <Text style={styles.dueSoonPillText}>Due Soon</Text>
                  </View>
                </View>
              </View>

              {/* Orange Progress Bar */}
              <View style={styles.serviceProgressBarTrack}>
                <View style={[styles.serviceProgressBarFill, { width: '70%' }]} />
              </View>

              {/* View Service History Link */}
              <TouchableOpacity
                onPress={() => navigation.navigate('RepairHistory')}
                activeOpacity={0.7}
                style={styles.serviceHistoryLinkBtn}
              >
                <Text style={styles.serviceHistoryLinkText}>View Service History  →</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 8. QUICK ACTIONS (4 Equal Action Cards)                      */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionHeaderTitle}>Quick Actions</Text>

          <View style={styles.quickActionsRow}>
            {/* 1. + Add Vehicle (Blue) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('AddEditVehicle')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="car" size={16} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>+ Add Vehicle</Text>
            </TouchableOpacity>

            {/* 2. Fuel Log (Cyan) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('FuelHistory')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="water" size={16} color="#22D3EE" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Fuel Log</Text>
            </TouchableOpacity>

            {/* 3. Service (Orange) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('RepairHistory')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(249, 115, 22, 0.15)' }]}>
                <Ionicons name="construct" size={16} color="#FB923C" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Service</Text>
            </TouchableOpacity>

            {/* 4. Documents (Purple) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('VehicleDocuments')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="document-text" size={16} color="#C084FC" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Documents</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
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
    zIndex: 0,
  },
  scrollView: {
    flex: 1,
    zIndex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  headerSquareBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerAddBtn: {
    borderColor: 'rgba(56, 189, 248, 0.35)',
    backgroundColor: 'rgba(14, 30, 52, 0.65)',
  },
  headerCenterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 12,
  },
  carBadgeContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    borderWidth: 1.5,
    borderColor: 'rgba(56, 189, 248, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  headerTextWrapper: {
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.2,
  },
  headerSubtitle: {
    fontSize: 11.5,
    color: '#94A3B8',
    marginTop: 1,
  },

  /* My Garage Card */
  garageCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 12,
    marginBottom: 12,
  },
  garageSectionTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 10,
  },
  garageMetricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  garageMetricCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  garageIconBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 3,
  },
  garageValueText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  garageUnitText: {
    fontSize: 9.5,
    fontWeight: '400',
    color: '#94A3B8',
  },
  garageLabelText: {
    fontSize: 9,
    color: '#94A3B8',
    textAlign: 'center',
  },
  garageMetricDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },

  /* Search Bar */
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 38,
    marginBottom: 10,
  },
  searchTextInput: {
    flex: 1,
    fontSize: 12,
    color: '#F5F7FF',
    paddingVertical: 0,
  },

  /* Filter Chips */
  filterChipsRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 12,
  },
  filterChip: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterChipActive: {
    backgroundColor: 'rgba(8, 28, 54, 0.85)',
    borderColor: '#38BDF8',
  },
  filterChipText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#94A3B8',
  },
  filterChipTextActive: {
    color: '#38BDF8',
    fontWeight: '700',
  },

  /* Primary Vehicle Hero Card */
  heroCard: {
    borderRadius: 20,
    backgroundColor: 'rgba(10, 16, 26, 0.88)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 14,
    marginBottom: 14,
    overflow: 'hidden',
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 110,
    position: 'relative',
    marginBottom: 12,
  },
  heroLeftInfo: {
    flex: 1.1,
    justifyContent: 'center',
    zIndex: 2,
  },
  heroPrimarySubtitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#38BDF8',
    marginBottom: 2,
  },
  heroCarTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#F5F7FF',
    letterSpacing: -0.3,
    marginBottom: 2,
  },
  heroCarSpecs: {
    fontSize: 11,
    color: '#94A3B8',
    marginBottom: 8,
  },
  heroStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heroPrimaryPill: {
    backgroundColor: 'rgba(56, 189, 248, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.4)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 1.5,
  },
  heroPrimaryPillText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#38BDF8',
  },
  heroActiveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34D399',
  },
  activeText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#34D399',
  },
  heroRightImageWrapper: {
    flex: 1.2,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  heroFavButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(15, 23, 42, 0.7)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 3,
  },
  heroFavButtonActive: {
    borderColor: 'rgba(244, 63, 94, 0.45)',
    backgroundColor: 'rgba(244, 63, 94, 0.15)',
  },
  heroCarImage: {
    width: '100%',
    height: 105,
    borderRadius: 12,
  },

  /* Hero Metrics Strip (3 Columns) */
  heroMetricsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  heroMetricCol: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  heroMetricIconBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroMetricVal: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  heroMetricUnit: {
    fontSize: 9.5,
    fontWeight: '400',
    color: '#94A3B8',
  },
  heroMetricLbl: {
    fontSize: 8.5,
    color: '#94A3B8',
  },
  heroMetricDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginHorizontal: 4,
  },

  /* My Vehicles Section */
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionHeaderTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  viewAllText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#38BDF8',
  },

  /* Continuous Vehicles Card */
  vehiclesContinuousCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    overflow: 'hidden',
    marginBottom: 14,
  },
  vehicleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  vehicleThumbnail: {
    width: 72,
    height: 52,
    borderRadius: 10,
    marginRight: 10,
  },
  vehicleMiddleCol: {
    flex: 1,
  },
  vehicleTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  vehicleNameText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  smallPrimaryPill: {
    backgroundColor: 'rgba(56, 189, 248, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.4)',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  smallPrimaryPillText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#38BDF8',
  },
  vehicleSpecsText: {
    fontSize: 10,
    color: '#94A3B8',
    marginBottom: 2,
  },
  vehicleMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vehicleOdoText: {
    fontSize: 9.5,
    color: '#CBD5E1',
  },
  inlineActiveDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#34D399',
    marginHorizontal: 4,
  },
  inlineActiveText: {
    fontSize: 9.5,
    fontWeight: '600',
    color: '#34D399',
  },
  vehicleFuelCol: {
    alignItems: 'flex-end',
    marginHorizontal: 4,
  },
  vehicleFuelVal: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  vehicleFuelLbl: {
    fontSize: 9,
    color: '#94A3B8',
  },
  vehicleRowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginLeft: 92,
  },
  emptyContainer: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#CBD5E1',
  },
  emptySubtitle: {
    fontSize: 10.5,
    color: '#64748B',
    marginTop: 2,
  },

  /* Two Column Section */
  twoColumnRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  columnBlock: {
    flex: 1,
  },
  healthGlassCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  columnCardTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 8,
  },
  healthGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  healthGridItem: {
    alignItems: 'center',
    flex: 1,
  },
  healthIconBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 3,
  },
  healthItemName: {
    fontSize: 8.5,
    color: '#94A3B8',
    marginBottom: 1,
    textAlign: 'center',
  },
  healthItemStatus: {
    fontSize: 8.5,
    fontWeight: '700',
    textAlign: 'center',
  },

  /* Upcoming Service Card */
  serviceGlassCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  serviceHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  serviceOrangeBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(249, 115, 22, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  serviceCarName: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#38BDF8',
  },
  serviceTypeName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 4,
  },
  serviceDueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  serviceDueKm: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FB923C',
  },
  serviceDueKmUnit: {
    fontSize: 10,
    fontWeight: '400',
    color: '#94A3B8',
  },
  serviceDaysRight: {
    alignItems: 'flex-end',
  },
  serviceOrDaysText: {
    fontSize: 8.5,
    color: '#94A3B8',
    marginBottom: 2,
  },
  dueSoonPill: {
    backgroundColor: 'rgba(249, 115, 22, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.4)',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  dueSoonPillText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#FB923C',
  },
  serviceProgressBarTrack: {
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 1.5,
    overflow: 'hidden',
    marginBottom: 6,
  },
  serviceProgressBarFill: {
    height: '100%',
    backgroundColor: '#FB923C',
  },
  serviceHistoryLinkBtn: {
    alignSelf: 'flex-start',
  },
  serviceHistoryLinkText: {
    fontSize: 9.5,
    fontWeight: '600',
    color: '#38BDF8',
  },

  /* Quick Actions */
  quickActionsSection: {
    marginBottom: 12,
  },
  quickActionsRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 8,
  },
  quickActionCard: {
    flex: 1,
    borderRadius: 14,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingVertical: 10,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  quickActionLabel: {
    fontSize: 9.5,
    fontWeight: '600',
    color: '#CBD5E1',
    textAlign: 'center',
  },
});
