import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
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

import { useVehicleDashboard, useVehicleAnalytics } from '../api/hooks';

export function VehicleDashboardScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  const { data: _dashboardData } = useVehicleDashboard();
  const { data: _analyticsData } = useVehicleAnalytics();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow (Cyan / Deep Blue Glow) */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={420}>
          <Defs>
            <SvgLinearGradient id="vehicleAmbientGrad" x1="0.75" y1="0" x2="0.95" y2="0.95">
              <Stop offset="0%" stopColor="#0369A1" stopOpacity="0.45" />
              <Stop offset="50%" stopColor="#1E1B4B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={420} fill="url(#vehicleAmbientGrad)" />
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
        {/* HEADER: Back Button + Vehicle Badge + Title + (+) Button     */}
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
            <View style={styles.vehicleBadgeContainer}>
              <Ionicons name="car" size={22} color="#38BDF8" />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Vehicles</Text>
              <Text style={styles.headerSubtitle}>Manage your vehicles</Text>
            </View>
          </View>

          {/* Add (+) Button */}
          <TouchableOpacity
            style={styles.headerSquareBtn}
            onPress={() => navigation.navigate('AddEditVehicle')}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add vehicle"
          >
            <Ionicons name="add" size={24} color="#38BDF8" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* MY VEHICLE HERO CARD (Toyota Camry)                          */}
        {/* ============================================================ */}
        <TouchableOpacity
          style={styles.heroCard}
          onPress={() => navigation.navigate('VehicleDetails', { id: 'veh_camry' })}
          activeOpacity={0.88}
        >
          <View style={styles.heroTopContent}>
            {/* Left Content */}
            <View style={styles.heroLeftDetails}>
              <Text style={styles.heroMyVehicleLabel}>My Vehicle</Text>
              <Text style={styles.heroCarName}>Toyota Camry</Text>

              <View style={styles.heroYearPill}>
                <Text style={styles.heroYearText}>2024</Text>
              </View>

              <View style={styles.heroStatusPill}>
                <View style={styles.heroStatusDot} />
                <Text style={styles.heroStatusText}>Active</Text>
              </View>
            </View>

            {/* Right Side: Car Image with Dark Gradient Blend */}
            <View style={styles.heroCarImageWrapper}>
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&auto=format&fit=crop&q=80',
                }}
                style={styles.heroCarImage}
                resizeMode="contain"
              />
            </View>
          </View>

          {/* Bottom Metrics Strip */}
          <View style={styles.heroMetricsStrip}>
            {/* Metric 1: Odometer */}
            <View style={styles.heroMetricCol}>
              <View style={[styles.heroMetricIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="speedometer-outline" size={14} color="#38BDF8" />
              </View>
              <View>
                <Text style={styles.heroMetricLabel}>Odometer</Text>
                <Text style={styles.heroMetricValue}>24,580 <Text style={styles.heroMetricUnit}>km</Text></Text>
              </View>
            </View>

            <View style={styles.heroMetricDivider} />

            {/* Metric 2: Fuel */}
            <View style={styles.heroMetricCol}>
              <View style={[styles.heroMetricIconBox, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="water-outline" size={14} color="#22D3EE" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.heroMetricLabel}>Fuel</Text>
                <Text style={styles.heroMetricValue}>68%</Text>
                {/* Mini Fuel Progress Bar */}
                <View style={styles.heroFuelTrack}>
                  <View style={[styles.heroFuelFill, { width: '68%' }]} />
                </View>
              </View>
            </View>

            <View style={styles.heroMetricDivider} />

            {/* Metric 3: Next Service */}
            <View style={styles.heroMetricCol}>
              <View style={[styles.heroMetricIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="construct-outline" size={14} color="#38BDF8" />
              </View>
              <View>
                <Text style={styles.heroMetricLabel}>Next Service</Text>
                <Text style={styles.heroMetricValue}>1,420 <Text style={styles.heroMetricUnit}>km</Text></Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* ============================================================ */}
        {/* VEHICLE OVERVIEW (4 Columns)                                 */}
        {/* ============================================================ */}
        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionHeaderTitle}>Vehicle Overview</Text>
        </View>

        <View style={styles.overviewCard}>
          {/* Col 1: Vehicles */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="car-outline" size={15} color="#38BDF8" />
            </View>
            <Text style={styles.overviewNumber}>2</Text>
            <Text style={styles.overviewLabel}>Vehicles</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Col 2: km */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="speedometer-outline" size={15} color="#C084FC" />
            </View>
            <Text style={styles.overviewNumber}>24,580</Text>
            <Text style={styles.overviewLabel}>km</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Col 3: Fuel */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
              <Ionicons name="water-outline" size={15} color="#22D3EE" />
            </View>
            <Text style={styles.overviewNumber}>68%</Text>
            <Text style={styles.overviewLabel}>Fuel</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Col 4: Service */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
              <Ionicons name="construct-outline" size={15} color="#34D399" />
            </View>
            <Text style={styles.overviewNumber}>1</Text>
            <Text style={styles.overviewLabel}>Service</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* TWO-COLUMN SECTION: Fuel Summary + Upcoming Service          */}
        {/* ============================================================ */}
        <View style={styles.twoColumnRow}>
          {/* Left Card: Fuel Summary */}
          <View style={styles.columnBlock}>
            <TouchableOpacity
              style={styles.compactGlassCard}
              onPress={() => navigation.navigate('FuelHistory')}
              activeOpacity={0.8}
            >
              <View style={styles.cardHeaderRow}>
                <Text style={styles.compactCardTitle}>Fuel Summary</Text>
                <Ionicons name="chevron-forward" size={14} color="#64748B" />
              </View>

              <Text style={styles.fuelMonthLink}>This Month</Text>
              <Text style={styles.fuelAmountText}>₹8,420</Text>

              <View style={styles.cardInnerDivider} />

              <View style={styles.fuelMetricsRow}>
                <View>
                  <Text style={styles.fuelMetricLabel}>Fuel Filled</Text>
                  <Text style={styles.fuelMetricValue}>86 L</Text>
                </View>
                <View>
                  <Text style={styles.fuelMetricLabel}>Average</Text>
                  <Text style={styles.fuelMetricValue}>14.8 km/L</Text>
                </View>
              </View>

              {/* Segmented Fuel Bar */}
              <View style={styles.fuelSegmentedBar}>
                <View style={[styles.fuelSegment, { width: '50%', backgroundColor: '#38BDF8' }]} />
                <View style={[styles.fuelSegment, { width: '30%', backgroundColor: '#22D3EE' }]} />
                <View style={[styles.fuelSegment, { width: '20%', backgroundColor: '#34D399' }]} />
              </View>

              <Text style={styles.bottomCardLink}>View Fuel History →</Text>
            </TouchableOpacity>
          </View>

          {/* Right Card: Upcoming Service */}
          <View style={styles.columnBlock}>
            <TouchableOpacity
              style={styles.compactGlassCard}
              onPress={() => navigation.navigate('ServiceHistory')}
              activeOpacity={0.8}
            >
              <View style={styles.cardHeaderRow}>
                <Text style={styles.compactCardTitle}>Upcoming Service</Text>
                <Ionicons name="chevron-forward" size={14} color="#64748B" />
              </View>

              <Text style={styles.serviceCarName}>Toyota Camry</Text>

              <View style={styles.serviceContentRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.serviceMainTitle}>Oil Change</Text>
                  <Text style={styles.serviceDueText}>Due in 1,420 km</Text>
                </View>

                {/* Glowing Orange Wrench Icon Badge */}
                <View style={styles.serviceWrenchCircle}>
                  <Ionicons name="construct" size={18} color="#F59E0B" />
                </View>
              </View>

              {/* Orange Progress Track */}
              <View style={styles.serviceProgressTrack}>
                <View style={[styles.serviceProgressFill, { width: '45%' }]} />
              </View>

              <Text style={styles.serviceDaysText}>📅  or 12 days</Text>

              <Text style={styles.bottomCardLink}>View Service History →</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: My Vehicles                                         */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>My Vehicles</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('VehicleList')}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.viewAllText}>View all  ›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.vehiclesContinuousCard}>
          {/* Vehicle 1: Toyota Camry */}
          <TouchableOpacity
            style={styles.vehicleRow}
            onPress={() => navigation.navigate('VehicleDetails', { id: 'veh_camry' })}
            activeOpacity={0.7}
          >
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=300&auto=format&fit=crop&q=80',
              }}
              style={styles.vehicleThumbnail}
              resizeMode="cover"
            />

            <View style={styles.vehicleInfoCol}>
              <View style={styles.vehicleTitleRow}>
                <Text style={styles.vehicleNameText}>Toyota Camry</Text>
                <View style={styles.primaryPill}>
                  <Text style={styles.primaryPillText}>Primary</Text>
                </View>
              </View>
              <Text style={styles.vehicleMetaText}>24,580 km</Text>
              <Text style={styles.vehicleActiveText}>● Active</Text>
            </View>

            <Ionicons name="chevron-forward" size={16} color="#64748B" style={styles.vehicleChevron} />
          </TouchableOpacity>

          <View style={styles.vehicleRowDivider} />

          {/* Vehicle 2: Honda Activa 6G */}
          <TouchableOpacity
            style={styles.vehicleRow}
            onPress={() => navigation.navigate('VehicleDetails', { id: 'veh_activa' })}
            activeOpacity={0.7}
          >
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=300&auto=format&fit=crop&q=80',
              }}
              style={styles.vehicleThumbnail}
              resizeMode="cover"
            />

            <View style={styles.vehicleInfoCol}>
              <Text style={styles.vehicleNameText}>Honda Activa 6G</Text>
              <Text style={styles.vehicleMetaText}>8,420 km</Text>
              <Text style={styles.vehicleActiveText}>● Active</Text>
            </View>

            <Ionicons name="chevron-forward" size={16} color="#64748B" style={styles.vehicleChevron} />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Vehicle Health                                      */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>Vehicle Health</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('VehicleAnalytics')}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.viewAllText}>View details  ›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.healthCard}>
          {/* Engine */}
          <View style={styles.healthCol}>
            <View style={[styles.healthIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
              <Ionicons name="cog-outline" size={15} color="#34D399" />
            </View>
            <Text style={styles.healthLabel}>Engine</Text>
            <Text style={[styles.healthStatusText, { color: '#34D399' }]}>Good</Text>
          </View>

          <View style={styles.healthDivider} />

          {/* Service */}
          <View style={styles.healthCol}>
            <View style={[styles.healthIconBadge, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
              <Ionicons name="construct-outline" size={15} color="#F59E0B" />
            </View>
            <Text style={styles.healthLabel}>Service</Text>
            <Text style={[styles.healthStatusText, { color: '#F59E0B' }]}>Due Soon</Text>
          </View>

          <View style={styles.healthDivider} />

          {/* Insurance */}
          <View style={styles.healthCol}>
            <View style={[styles.healthIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
              <Ionicons name="shield-checkmark-outline" size={15} color="#34D399" />
            </View>
            <Text style={styles.healthLabel}>Insurance</Text>
            <Text style={[styles.healthStatusText, { color: '#34D399' }]}>Valid</Text>
          </View>

          <View style={styles.healthDivider} />

          {/* Documents */}
          <View style={styles.healthCol}>
            <View style={[styles.healthIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
              <Ionicons name="document-text-outline" size={15} color="#34D399" />
            </View>
            <Text style={styles.healthLabel}>Documents</Text>
            <Text style={[styles.healthStatusText, { color: '#34D399' }]}>Valid</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Quick Actions                                       */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionHeaderTitle}>Quick Actions</Text>

          <View style={styles.quickActionsGrid}>
            {/* Action 1: Add Vehicle */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('AddEditVehicle')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="car-outline" size={16} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionText}>+ Add Vehicle</Text>
            </TouchableOpacity>

            {/* Action 2: Fuel Log */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('FuelHistory')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="water-outline" size={16} color="#22D3EE" />
              </View>
              <Text style={styles.quickActionText}>Fuel Log</Text>
            </TouchableOpacity>

            {/* Action 3: Service */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('ServiceHistory')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <Ionicons name="construct-outline" size={16} color="#F59E0B" />
              </View>
              <Text style={styles.quickActionText}>Service</Text>
            </TouchableOpacity>

            {/* Action 4: Documents */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('VehicleDocuments')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="document-text-outline" size={16} color="#C084FC" />
              </View>
              <Text style={styles.quickActionText}>Documents</Text>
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
    left: 0,
    right: 0,
    height: 420,
    zIndex: 0,
  },
  scrollView: {
    flex: 1,
    zIndex: 1,
  },
  scrollContent: {
    paddingHorizontal: 14,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  headerSquareBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(18, 24, 38, 0.75)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenterRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  vehicleBadgeContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(8, 30, 50, 0.9)',
    borderWidth: 1.5,
    borderColor: '#38BDF8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.55,
    shadowRadius: 8,
    elevation: 4,
  },
  headerTextWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#9CA6B8',
    marginTop: 1,
  },

  /* Hero Card */
  heroCard: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.25)',
    marginBottom: 14,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    padding: 14,
  },
  heroTopContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  heroLeftDetails: {
    flex: 1,
  },
  heroMyVehicleLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#38BDF8',
    marginBottom: 2,
  },
  heroCarName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  heroYearPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(56, 189, 248, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.4)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginBottom: 6,
  },
  heroYearText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#38BDF8',
  },
  heroStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(52, 211, 153, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.4)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  heroStatusDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#34D399',
    marginRight: 4,
  },
  heroStatusText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#34D399',
  },
  heroCarImageWrapper: {
    width: '48%',
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  heroMetricsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
  },
  heroMetricCol: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroMetricIconBox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  heroMetricLabel: {
    fontSize: 9.5,
    color: '#9CA6B8',
  },
  heroMetricValue: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  heroMetricUnit: {
    fontSize: 10,
    fontWeight: '400',
    color: '#CBD5E1',
  },
  heroFuelTrack: {
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 1.5,
    marginTop: 2,
    overflow: 'hidden',
    width: 44,
  },
  heroFuelFill: {
    height: '100%',
    backgroundColor: '#22D3EE',
  },
  heroMetricDivider: {
    width: 1,
    height: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginHorizontal: 4,
  },

  /* Overview Card */
  sectionTitleRow: {
    marginBottom: 8,
  },
  sectionHeaderTitle: {
    fontSize: 15.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  overviewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingVertical: 12,
    paddingHorizontal: 4,
    marginBottom: 14,
  },
  overviewCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overviewIconBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  overviewNumber: {
    fontSize: 16.5,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  overviewLabel: {
    fontSize: 10.5,
    color: '#9CA6B8',
    fontWeight: '500',
  },
  overviewDivider: {
    width: 1,
    height: 38,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },

  /* Two Column Section */
  twoColumnRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
    alignItems: 'stretch',
  },
  columnBlock: {
    flex: 1,
  },
  compactGlassCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  compactCardTitle: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  fuelMonthLink: {
    fontSize: 10.5,
    color: '#38BDF8',
    fontWeight: '500',
  },
  fuelAmountText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.5,
    marginVertical: 2,
  },
  cardInnerDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginVertical: 6,
  },
  fuelMetricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  fuelMetricLabel: {
    fontSize: 9.5,
    color: '#9CA6B8',
  },
  fuelMetricValue: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  fuelSegmentedBar: {
    flexDirection: 'row',
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 8,
  },
  fuelSegment: {
    height: '100%',
  },
  bottomCardLink: {
    fontSize: 10,
    fontWeight: '600',
    color: '#38BDF8',
    marginTop: 'auto',
  },

  /* Service Card Details */
  serviceCarName: {
    fontSize: 10.5,
    color: '#38BDF8',
    fontWeight: '500',
  },
  serviceContentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 4,
  },
  serviceMainTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  serviceDueText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#F59E0B',
  },
  serviceWrenchCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    borderWidth: 1.5,
    borderColor: '#F59E0B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  serviceProgressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    marginVertical: 4,
  },
  serviceProgressFill: {
    height: '100%',
    backgroundColor: '#F59E0B',
  },
  serviceDaysText: {
    fontSize: 10,
    color: '#CBD5E1',
    marginBottom: 6,
  },

  /* My Vehicles */
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  viewAllText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#38BDF8',
  },
  vehiclesContinuousCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 14,
  },
  vehicleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
  },
  vehicleThumbnail: {
    width: 54,
    height: 38,
    borderRadius: 8,
    marginRight: 8,
  },
  vehicleInfoCol: {
    flex: 1,
    justifyContent: 'center',
  },
  vehicleTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  vehicleNameText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  primaryPill: {
    backgroundColor: 'rgba(56, 189, 248, 0.18)',
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  primaryPillText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#38BDF8',
  },
  vehicleMetaText: {
    fontSize: 11,
    color: '#9CA6B8',
    marginTop: 1,
  },
  vehicleActiveText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#34D399',
    marginTop: 1,
  },
  vehicleChevron: {
    marginLeft: 2,
  },
  vehicleRowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },

  /* Vehicle Health */
  healthCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingVertical: 12,
    paddingHorizontal: 4,
    marginBottom: 14,
  },
  healthCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  healthIconBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  healthLabel: {
    fontSize: 10,
    color: '#9CA6B8',
    marginBottom: 1,
  },
  healthStatusText: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  healthDivider: {
    width: 1,
    height: 36,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },

  /* Quick Actions */
  quickActionsSection: {
    marginBottom: 10,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
    marginTop: 8,
  },
  quickActionTile: {
    flex: 1,
    borderRadius: 14,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingVertical: 12,
    paddingHorizontal: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionIconBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  quickActionText: {
    fontSize: 9.5,
    fontWeight: '500',
    color: '#E2E8F0',
    textAlign: 'center',
  },
});
