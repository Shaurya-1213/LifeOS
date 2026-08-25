import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  Platform,
  Modal,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Rect,
} from 'react-native-svg';

import { useVehicle, useDeleteVehicle } from '../api/hooks';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

export function VehicleDetailsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const vehicleId = route.params?.id || 'veh_camry';

  const { data: _vehicleBackend } = useVehicle(vehicleId);
  const deleteMutation = useDeleteVehicle();
  const showToast = useToastStore((s) => s.showToast);

  const [moreMenuVisible, setMoreMenuVisible] = useState(false);

  const handleDeleteVehicle = () => {
    setMoreMenuVisible(false);
    Alert.alert('Delete Vehicle', 'Are you sure you want to delete this vehicle from your garage?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            if (vehicleId && vehicleId !== 'veh_camry') {
              await deleteMutation.mutateAsync(vehicleId);
            }
            showToast('Vehicle deleted successfully', 'success');
            navigation.goBack();
          } catch (e: any) {
            showToast('Failed to delete vehicle', 'error');
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow (Cyan / Deep Indigo) */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={420}>
          <Defs>
            <SvgLinearGradient id="vehDetailsGlow" x1="0.75" y1="0" x2="0.95" y2="0.95">
              <Stop offset="0%" stopColor="#0369A1" stopOpacity="0.45" />
              <Stop offset="50%" stopColor="#1E1B4B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={420} fill="url(#vehDetailsGlow)" />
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
        {/* HEADER: Back Button + Neon Car Badge + Title + (•••) Button  */}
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
              <Text style={styles.headerTitle}>Toyota Camry</Text>
              <Text style={styles.headerSubtitle}>
                2024 • <Text style={{ color: '#34D399', fontWeight: '600' }}>Active</Text>
              </Text>
            </View>
          </View>

          {/* More Options Button (•••) */}
          <TouchableOpacity
            style={styles.headerSquareBtn}
            onPress={() => setMoreMenuVisible(true)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="More options"
          >
            <Ionicons name="ellipsis-horizontal" size={22} color="#F5F7FF" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* MY VEHICLE HERO CARD (Toyota Camry)                          */}
        {/* ============================================================ */}
        <View style={styles.heroCard}>
          <View style={styles.heroTopContent}>
            {/* Left Content */}
            <View style={styles.heroLeftDetails}>
              <Text style={styles.heroMyVehicleLabel}>My Vehicle</Text>
              <Text style={styles.heroCarName}>Toyota Camry</Text>

              <View style={styles.heroPillsRow}>
                <View style={styles.heroYearPill}>
                  <Text style={styles.heroYearText}>2024</Text>
                </View>

                <View style={styles.heroStatusPill}>
                  <View style={styles.heroStatusDot} />
                  <Text style={styles.heroStatusText}>Active</Text>
                </View>
              </View>
            </View>

            {/* Right Side: Car Image with Dark Night City Background */}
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
        </View>

        {/* ============================================================ */}
        {/* VEHICLE INFORMATION (Continuous 6-row glass card)            */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>Vehicle Information</Text>
        </View>

        <View style={styles.infoContinuousCard}>
          {/* Row 1: Vehicle */}
          <TouchableOpacity
            style={styles.infoRow}
            onPress={() => showToast('Vehicle: Toyota Camry', 'info')}
            activeOpacity={0.7}
          >
            <View style={[styles.infoIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="car-outline" size={14} color="#38BDF8" />
            </View>
            <Text style={styles.infoLabel}>Vehicle</Text>
            <Text style={styles.infoValue}>Toyota Camry</Text>
            <Ionicons name="chevron-forward" size={14} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.infoDivider} />

          {/* Row 2: Model Year */}
          <TouchableOpacity
            style={styles.infoRow}
            onPress={() => showToast('Model Year: 2024', 'info')}
            activeOpacity={0.7}
          >
            <View style={[styles.infoIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="calendar-outline" size={14} color="#38BDF8" />
            </View>
            <Text style={styles.infoLabel}>Model Year</Text>
            <Text style={styles.infoValue}>2024</Text>
            <Ionicons name="chevron-forward" size={14} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.infoDivider} />

          {/* Row 3: Vehicle Type */}
          <TouchableOpacity
            style={styles.infoRow}
            onPress={() => showToast('Vehicle Type: Sedan', 'info')}
            activeOpacity={0.7}
          >
            <View style={[styles.infoIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="car-sport-outline" size={14} color="#38BDF8" />
            </View>
            <Text style={styles.infoLabel}>Vehicle Type</Text>
            <Text style={styles.infoValue}>Sedan</Text>
            <Ionicons name="chevron-forward" size={14} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.infoDivider} />

          {/* Row 4: Fuel Type */}
          <TouchableOpacity
            style={styles.infoRow}
            onPress={() => showToast('Fuel Type: Petrol', 'info')}
            activeOpacity={0.7}
          >
            <View style={[styles.infoIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="water-outline" size={14} color="#38BDF8" />
            </View>
            <Text style={styles.infoLabel}>Fuel Type</Text>
            <Text style={styles.infoValue}>Petrol</Text>
            <Ionicons name="chevron-forward" size={14} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.infoDivider} />

          {/* Row 5: Transmission */}
          <TouchableOpacity
            style={styles.infoRow}
            onPress={() => showToast('Transmission: Automatic', 'info')}
            activeOpacity={0.7}
          >
            <View style={[styles.infoIconBox, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
              <Ionicons name="git-branch-outline" size={14} color="#22D3EE" />
            </View>
            <Text style={styles.infoLabel}>Transmission</Text>
            <Text style={styles.infoValue}>Automatic</Text>
            <Ionicons name="chevron-forward" size={14} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.infoDivider} />

          {/* Row 6: Registration */}
          <TouchableOpacity
            style={styles.infoRow}
            onPress={() => navigation.navigate('VehicleDocuments')}
            activeOpacity={0.7}
          >
            <View style={[styles.infoIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="document-text-outline" size={14} color="#38BDF8" />
            </View>
            <Text style={styles.infoLabel}>Registration</Text>
            <Text style={[styles.infoValue, { color: '#94A3B8' }]}>Not added</Text>
            <Ionicons name="chevron-forward" size={14} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* TWO-COLUMN SECTION: Usage + Fuel                             */}
        {/* ============================================================ */}
        <View style={styles.twoColumnRow}>
          {/* Left Card: Usage */}
          <View style={styles.columnBlock}>
            <View style={styles.compactGlassCard}>
              <Text style={styles.compactCardTitle}>Usage</Text>

              <View style={styles.usageRow}>
                <Text style={styles.usageLabel}>Current Odometer</Text>
                <Text style={styles.usageValue}>24,580 km</Text>
              </View>

              <View style={styles.usageRow}>
                <Text style={styles.usageLabel}>Average Monthly</Text>
                <Text style={styles.usageValue}>1,240 km</Text>
              </View>

              <View style={styles.usageRow}>
                <Text style={styles.usageLabel}>Total Distance</Text>
                <Text style={styles.usageValue}>24,580 km</Text>
              </View>

              {/* Cyan Horizontal Progress Bar */}
              <View style={styles.usageProgressBar}>
                <View style={[styles.usageProgressFill, { width: '75%' }]} />
              </View>
            </View>
          </View>

          {/* Right Card: Fuel */}
          <View style={styles.columnBlock}>
            <TouchableOpacity
              style={styles.compactGlassCard}
              onPress={() => navigation.navigate('FuelHistory')}
              activeOpacity={0.8}
            >
              <Text style={styles.compactCardTitle}>Fuel</Text>

              <View style={styles.fuelHeaderRow}>
                <View style={styles.fuelIconCircle}>
                  <Ionicons name="water" size={18} color="#22D3EE" />
                </View>
                <View>
                  <Text style={styles.fuelHeaderLabel}>Current Fuel</Text>
                  <Text style={styles.fuelHeaderValue}>68%</Text>
                </View>
              </View>

              {/* Horizontal Fuel Progress Track */}
              <View style={styles.fuelCardTrack}>
                <View style={[styles.fuelCardFill, { width: '68%' }]} />
              </View>

              <View style={styles.fuelStatsGrid}>
                <View>
                  <Text style={styles.fuelSubLabel}>This Month</Text>
                  <Text style={styles.fuelPrimaryText}>₹8,420</Text>
                  <Text style={styles.fuelFilledNote}>86 L filled</Text>
                </View>
                <View>
                  <Text style={styles.fuelSubLabel}>Average Efficiency</Text>
                  <Text style={styles.fuelPrimaryText}>14.8 km/L</Text>
                </View>
              </View>

              <Text style={styles.bottomCardLink}>View Fuel History →</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Service & Maintenance (Full-width glass card)       */}
        {/* ============================================================ */}
        <TouchableOpacity
          style={styles.serviceMaintenanceCard}
          onPress={() => navigation.navigate('ServiceHistory')}
          activeOpacity={0.85}
        >
          <Text style={styles.sectionHeaderTitle}>Service & Maintenance</Text>

          <View style={styles.serviceMainContentRow}>
            {/* Left: Glowing Orange Wrench Badge */}
            <View style={styles.serviceLargeWrenchBadge}>
              <Ionicons name="construct" size={24} color="#F59E0B" />
            </View>

            {/* Middle Left: Next Service / Oil Change */}
            <View style={styles.serviceMiddleCol}>
              <Text style={styles.serviceSubHeader}>Next Service</Text>
              <Text style={styles.serviceItemTitle}>Oil Change</Text>
            </View>

            {/* Middle Right: Due In / 1,420 km + Due Soon pill */}
            <View style={styles.serviceDueCol}>
              <Text style={styles.serviceSubHeader}>Due In</Text>
              <Text style={styles.serviceDueKm}>1,420 km</Text>
              <View style={styles.dueSoonPill}>
                <Text style={styles.dueSoonText}>Due Soon</Text>
              </View>
            </View>

            {/* Far Right: or 12 days */}
            <Text style={styles.serviceDaysRemaining}>or 12 days</Text>
          </View>

          {/* Orange Service Progress Bar */}
          <View style={styles.serviceHorizontalTrack}>
            <View style={[styles.serviceHorizontalFill, { width: '45%' }]} />
          </View>

          <Text style={styles.bottomCardLink}>View Service History →</Text>
        </TouchableOpacity>

        {/* ============================================================ */}
        {/* TWO-COLUMN SECTION: Vehicle Health + Documents               */}
        {/* ============================================================ */}
        <View style={styles.twoColumnRow}>
          {/* Left Card: Vehicle Health */}
          <View style={styles.columnBlock}>
            <TouchableOpacity
              style={styles.compactGlassCard}
              onPress={() => navigation.navigate('VehicleAnalytics')}
              activeOpacity={0.8}
            >
              <Text style={styles.compactCardTitle}>Vehicle Health</Text>

              <View style={styles.healthGrid}>
                {/* Engine */}
                <View style={styles.healthGridItem}>
                  <View style={[styles.healthBadgeSmall, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                    <Ionicons name="cog-outline" size={13} color="#34D399" />
                  </View>
                  <Text style={styles.healthGridLabel}>Engine</Text>
                  <Text style={[styles.healthGridStatus, { color: '#34D399' }]}>Good</Text>
                </View>

                {/* Service */}
                <View style={styles.healthGridItem}>
                  <View style={[styles.healthBadgeSmall, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                    <Ionicons name="construct-outline" size={13} color="#F59E0B" />
                  </View>
                  <Text style={styles.healthGridLabel}>Service</Text>
                  <Text style={[styles.healthGridStatus, { color: '#F59E0B' }]}>Due Soon</Text>
                </View>

                {/* Insurance */}
                <View style={styles.healthGridItem}>
                  <View style={[styles.healthBadgeSmall, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                    <Ionicons name="shield-checkmark-outline" size={13} color="#34D399" />
                  </View>
                  <Text style={styles.healthGridLabel}>Insurance</Text>
                  <Text style={[styles.healthGridStatus, { color: '#34D399' }]}>Valid</Text>
                </View>

                {/* Documents */}
                <View style={styles.healthGridItem}>
                  <View style={[styles.healthBadgeSmall, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                    <Ionicons name="document-text-outline" size={13} color="#C084FC" />
                  </View>
                  <Text style={styles.healthGridLabel}>Documents</Text>
                  <Text style={[styles.healthGridStatus, { color: '#34D399' }]}>Valid</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>

          {/* Right Card: Documents */}
          <View style={styles.columnBlock}>
            <TouchableOpacity
              style={styles.compactGlassCard}
              onPress={() => navigation.navigate('VehicleDocuments')}
              activeOpacity={0.8}
            >
              <Text style={styles.compactCardTitle}>Documents</Text>

              {/* Row 1: Registration */}
              <View style={styles.docRow}>
                <Ionicons name="document-text-outline" size={13} color="#C084FC" style={{ marginRight: 4 }} />
                <Text style={styles.docLabel} numberOfLines={1}>Registration</Text>
                <Text style={[styles.docStatus, { color: '#34D399' }]}>Valid</Text>
                <Ionicons name="chevron-forward" size={12} color="#64748B" />
              </View>

              {/* Row 2: Insurance */}
              <View style={styles.docRow}>
                <Ionicons name="shield-outline" size={13} color="#C084FC" style={{ marginRight: 4 }} />
                <Text style={styles.docLabel} numberOfLines={1}>Insurance</Text>
                <Text style={[styles.docStatus, { color: '#34D399' }]}>Valid</Text>
                <Ionicons name="chevron-forward" size={12} color="#64748B" />
              </View>

              {/* Row 3: Pollution Certificate */}
              <View style={styles.docRow}>
                <Ionicons name="ribbon-outline" size={13} color="#C084FC" style={{ marginRight: 4 }} />
                <Text style={styles.docLabel} numberOfLines={1}>Pollution Certificate</Text>
                <Text style={[styles.docStatus, { color: '#34D399' }]}>Valid</Text>
                <Ionicons name="chevron-forward" size={12} color="#64748B" />
              </View>

              {/* Row 4: Driving / Vehicle Docs */}
              <View style={styles.docRow}>
                <Ionicons name="card-outline" size={13} color="#C084FC" style={{ marginRight: 4 }} />
                <Text style={styles.docLabel} numberOfLines={1}>Driving / Vehicle Docs</Text>
                <Text style={[styles.docStatus, { color: '#94A3B8' }]}>Not added</Text>
                <Ionicons name="chevron-forward" size={12} color="#64748B" />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Recent Activity (Full-width glass card)             */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>Recent Activity</Text>
        </View>

        <View style={styles.infoContinuousCard}>
          {/* Row 1: Fuel Filled */}
          <TouchableOpacity
            style={styles.infoRow}
            onPress={() => navigation.navigate('FuelHistory')}
            activeOpacity={0.7}
          >
            <View style={[styles.infoIconBox, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
              <Ionicons name="water-outline" size={14} color="#22D3EE" />
            </View>
            <Text style={styles.infoLabel}>Fuel Filled</Text>
            <Text style={styles.activityMetaText}>Aug 24 • 42 L</Text>
            <Ionicons name="chevron-forward" size={14} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.infoDivider} />

          {/* Row 2: Service Reminder */}
          <TouchableOpacity
            style={styles.infoRow}
            onPress={() => navigation.navigate('ServiceHistory')}
            activeOpacity={0.7}
          >
            <View style={[styles.infoIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
              <Ionicons name="construct-outline" size={14} color="#F59E0B" />
            </View>
            <Text style={styles.infoLabel}>Service Reminder</Text>
            <Text style={styles.activityMetaText}>Aug 22 • Oil Change</Text>
            <Ionicons name="chevron-forward" size={14} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.infoDivider} />

          {/* Row 3: Fuel Filled */}
          <TouchableOpacity
            style={styles.infoRow}
            onPress={() => navigation.navigate('FuelHistory')}
            activeOpacity={0.7}
          >
            <View style={[styles.infoIconBox, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
              <Ionicons name="water-outline" size={14} color="#22D3EE" />
            </View>
            <Text style={styles.infoLabel}>Fuel Filled</Text>
            <Text style={styles.activityMetaText}>Aug 18 • 44 L</Text>
            <Ionicons name="chevron-forward" size={14} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.infoDivider} />

          {/* Row 4: Odometer Updated */}
          <TouchableOpacity
            style={styles.infoRow}
            onPress={() => showToast('Odometer updated: 24,100 km', 'info')}
            activeOpacity={0.7}
          >
            <View style={[styles.infoIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="speedometer-outline" size={14} color="#38BDF8" />
            </View>
            <Text style={styles.infoLabel}>Odometer Updated</Text>
            <Text style={styles.activityMetaText}>Aug 15 • 24,100 km</Text>
            <Ionicons name="chevron-forward" size={14} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Quick Actions                                       */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionHeaderTitle}>Quick Actions</Text>

          <View style={styles.quickActionsGrid}>
            {/* Action 1: Fuel Log */}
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

            {/* Action 2: Service */}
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

            {/* Action 3: Documents */}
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

            {/* Action 4: Edit Vehicle */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('AddEditVehicle', { id: vehicleId })}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="create-outline" size={16} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionText}>Edit Vehicle</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* ============================================================ */}
      {/* MORE OPTIONS BOTTOM SHEET MODAL (•••)                         */}
      {/* ============================================================ */}
      <Modal
        visible={moreMenuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMoreMenuVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setMoreMenuVisible(false)}
        >
          <View style={styles.moreMenuSheet}>
            <View style={styles.moreMenuHandle} />
            <Text style={styles.moreMenuTitle}>Toyota Camry Options</Text>

            <TouchableOpacity
              style={styles.moreMenuItem}
              onPress={() => {
                setMoreMenuVisible(false);
                navigation.navigate('AddEditVehicle', { id: vehicleId });
              }}
            >
              <Ionicons name="create-outline" size={18} color="#38BDF8" style={{ marginRight: 12 }} />
              <Text style={styles.moreMenuItemText}>Edit Vehicle Details</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.moreMenuItem}
              onPress={() => {
                setMoreMenuVisible(false);
                navigation.navigate('FuelHistory');
              }}
            >
              <Ionicons name="water-outline" size={18} color="#22D3EE" style={{ marginRight: 12 }} />
              <Text style={styles.moreMenuItemText}>Log Fuel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.moreMenuItem}
              onPress={() => {
                setMoreMenuVisible(false);
                navigation.navigate('ServiceHistory');
              }}
            >
              <Ionicons name="construct-outline" size={18} color="#F59E0B" style={{ marginRight: 12 }} />
              <Text style={styles.moreMenuItemText}>Schedule Service</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.moreMenuItem}
              onPress={() => {
                setMoreMenuVisible(false);
                navigation.navigate('VehicleDocuments');
              }}
            >
              <Ionicons name="document-text-outline" size={18} color="#C084FC" style={{ marginRight: 12 }} />
              <Text style={styles.moreMenuItemText}>Manage Documents</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.moreMenuItem, { borderBottomWidth: 0 }]}
              onPress={handleDeleteVehicle}
            >
              <Ionicons name="trash-outline" size={18} color="#F87171" style={{ marginRight: 12 }} />
              <Text style={[styles.moreMenuItemText, { color: '#F87171' }]}>Delete Vehicle</Text>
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
    fontSize: 20,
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
  heroPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  heroYearPill: {
    backgroundColor: 'rgba(56, 189, 248, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.4)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  heroYearText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#38BDF8',
  },
  heroStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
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

  /* Section Title */
  sectionHeaderRow: {
    marginBottom: 8,
  },
  sectionHeaderTitle: {
    fontSize: 15.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },

  /* Continuous Info Card */
  infoContinuousCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
  },
  infoIconBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  infoLabel: {
    fontSize: 12.5,
    color: '#E2E8F0',
    flex: 1,
  },
  infoValue: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginRight: 6,
  },
  activityMetaText: {
    fontSize: 11.5,
    color: '#9CA6B8',
    marginRight: 6,
  },
  infoDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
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
  compactCardTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 6,
  },

  /* Usage Card Details */
  usageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 3,
  },
  usageLabel: {
    fontSize: 10,
    color: '#9CA6B8',
  },
  usageValue: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  usageProgressBar: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    marginTop: 8,
  },
  usageProgressFill: {
    height: '100%',
    backgroundColor: '#38BDF8',
  },

  /* Fuel Card Details */
  fuelHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  fuelIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  fuelHeaderLabel: {
    fontSize: 9.5,
    color: '#9CA6B8',
  },
  fuelHeaderValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  fuelCardTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    marginVertical: 4,
  },
  fuelCardFill: {
    height: '100%',
    backgroundColor: '#22D3EE',
  },
  fuelStatsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  fuelSubLabel: {
    fontSize: 9,
    color: '#9CA6B8',
  },
  fuelPrimaryText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  fuelFilledNote: {
    fontSize: 8.5,
    color: '#CBD5E1',
  },
  bottomCardLink: {
    fontSize: 10,
    fontWeight: '600',
    color: '#38BDF8',
    marginTop: 6,
  },

  /* Service & Maintenance Card */
  serviceMaintenanceCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 12,
    marginBottom: 14,
  },
  serviceMainContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  serviceLargeWrenchBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    borderWidth: 1.5,
    borderColor: '#F59E0B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  serviceMiddleCol: {
    flex: 1,
  },
  serviceSubHeader: {
    fontSize: 10,
    color: '#9CA6B8',
  },
  serviceItemTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  serviceDueCol: {
    alignItems: 'flex-start',
    marginRight: 6,
  },
  serviceDueKm: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F59E0B',
  },
  dueSoonPill: {
    backgroundColor: 'rgba(245, 158, 11, 0.18)',
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 1,
    marginTop: 1,
  },
  dueSoonText: {
    fontSize: 8.5,
    fontWeight: '600',
    color: '#F59E0B',
  },
  serviceDaysRemaining: {
    fontSize: 10.5,
    color: '#CBD5E1',
  },
  serviceHorizontalTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    marginTop: 4,
  },
  serviceHorizontalFill: {
    height: '100%',
    backgroundColor: '#F59E0B',
  },

  /* Vehicle Health & Documents */
  healthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 4,
    marginVertical: 4,
  },
  healthGridItem: {
    width: '47%',
    alignItems: 'center',
    paddingVertical: 4,
  },
  healthBadgeSmall: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  healthGridLabel: {
    fontSize: 9,
    color: '#9CA6B8',
  },
  healthGridStatus: {
    fontSize: 10,
    fontWeight: '600',
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 3.5,
  },
  docLabel: {
    fontSize: 9.5,
    color: '#CBD5E1',
    flex: 1,
  },
  docStatus: {
    fontSize: 9.5,
    fontWeight: '600',
    marginRight: 2,
  },

  /* Quick Actions Grid */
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

  /* Modal Menu */
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  moreMenuSheet: {
    backgroundColor: '#0B132B',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
  },
  moreMenuHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignSelf: 'center',
    marginBottom: 16,
  },
  moreMenuTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 12,
  },
  moreMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  moreMenuItemText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#F5F7FF',
  },
});
