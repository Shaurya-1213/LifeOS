import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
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
  Circle,
  Path,
  G,
} from 'react-native-svg';

import { useTrip, travelKeys } from '../api/hooks';
import { travelApi } from '../api/travel.endpoints';
import { useQueryClient } from '@tanstack/react-query';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

const TIMELINE_EVENTS = [
  {
    id: 't1',
    date: 'Aug 30',
    icon: 'airplane',
    iconRotate: '-35deg',
    iconBg: 'rgba(56, 189, 248, 0.15)',
    iconColor: '#38BDF8',
    title: 'Arrival in Goa',
    time: '10:30 AM',
  },
  {
    id: 't2',
    date: 'Aug 31',
    icon: 'leaf-outline',
    iconBg: 'rgba(168, 85, 247, 0.15)',
    iconColor: '#C084FC',
    title: 'Beach & Resort Day',
    time: '09:00 AM',
  },
  {
    id: 't3',
    date: 'Sep 01',
    icon: 'location-outline',
    iconBg: 'rgba(56, 189, 248, 0.15)',
    iconColor: '#38BDF8',
    title: 'North Goa Exploration',
    time: '10:00 AM',
  },
  {
    id: 't4',
    date: 'Sep 03',
    icon: 'airplane',
    iconRotate: '-35deg',
    iconBg: 'rgba(56, 189, 248, 0.15)',
    iconColor: '#38BDF8',
    title: 'Return Journey',
    time: '06:00 PM',
  },
];

export function TripDetailsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const tripId = route.params?.id || 'trip_goa';

  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  const showToast = useToastStore((s) => s.showToast);

  const { data: _backendTrip } = useTrip(tripId);
  const [moreMenuVisible, setMoreMenuVisible] = useState(false);

  // Packing list items
  const [packingItems, setPackingItems] = useState([
    { id: 'p1', label: 'Passport / ID', packed: true },
    { id: 'p2', label: 'Chargers', packed: true },
    { id: 'p3', label: 'Clothes', packed: false },
    { id: 'p4', label: 'Toiletries', packed: false },
    { id: 'p5', label: 'Sunglasses', packed: false },
  ]);

  const togglePackingItem = (id: string) => {
    setPackingItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, packed: !item.packed } : item))
    );
  };

  const packedCount = 4; // reference fixed 4 / 12 packed
  const totalPackingCount = 12;
  const packingPercent = 33; // reference 33%

  const handleDeleteTrip = () => {
    setMoreMenuVisible(false);
    Alert.alert('Delete Trip', 'Are you sure you want to delete this trip to Goa?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await travelApi.deleteTrip(tripId);
            showToast('Trip deleted successfully', 'success');
            queryClient.invalidateQueries({ queryKey: travelKeys.all(workspaceId) });
            navigation.goBack();
          } catch {
            showToast('Failed to delete trip', 'error');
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
            <SvgLinearGradient id="tripDetailsGlow" x1="0.8" y1="0" x2="0.95" y2="0.95">
              <Stop offset="0%" stopColor="#0369A1" stopOpacity="0.45" />
              <Stop offset="50%" stopColor="#1E1B4B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={420} fill="url(#tripDetailsGlow)" />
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
        {/* HEADER: Back Button + Travel Badge + Title/Subtitle + More (•••) */}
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

          {/* Header Title with Neon Airplane Badge */}
          <View style={styles.headerCenterRow}>
            <View style={styles.travelBadgeContainer}>
              <Ionicons name="airplane" size={22} color="#38BDF8" style={{ transform: [{ rotate: '-35deg' }] }} />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Goa</Text>
              <Text style={styles.headerSubtitle}>Aug 30 – Sep 03 · 5 days</Text>
            </View>
          </View>

          {/* More Options (•••) Button */}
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
        {/* GOA HERO CARD                                                */}
        {/* ============================================================ */}
        <View style={styles.heroCard}>
          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80' }}
            style={styles.heroImageBg}
            imageStyle={styles.heroImageRadius}
          >
            <View style={styles.heroOverlay}>
              <View style={styles.heroContentRow}>
                {/* Left Details */}
                <View style={styles.heroLeftDetails}>
                  <Text style={styles.heroDestinationTitle}>Goa</Text>
                  <Text style={styles.heroCountryText}>📍 India</Text>
                  <Text style={styles.heroDateMeta}>▣ Aug 30 – Sep 03</Text>
                  <Text style={styles.heroDurationMeta}>◷ 5 days</Text>

                  <View style={styles.heroStatusPill}>
                    <View style={styles.heroStatusDot} />
                    <Text style={styles.heroStatusText}>Upcoming</Text>
                  </View>
                </View>

                {/* Right Neon Countdown Ring */}
                <View style={styles.heroCountdownContainer}>
                  <View style={styles.countdownRing}>
                    <Text style={styles.countdownNumber}>5</Text>
                    <Text style={styles.countdownDays}>days</Text>
                    <Text style={styles.countdownToGo}>to go</Text>
                  </View>
                </View>
              </View>

              {/* Dotted Curved Flight Path Illustration Across Bottom */}
              <View style={styles.flightPathContainer} pointerEvents="none">
                <Svg width="100%" height={36} viewBox="0 0 280 36">
                  <Path
                    d="M 10 24 C 60 8, 120 4, 180 20 C 210 28, 230 26, 250 12"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    strokeOpacity="0.85"
                  />
                  <G transform="translate(140, 8) rotate(15)">
                    <Path
                      d="M0 -5 L2 -1 L7 0 L2 1 L1 4 L-1 4 L-0.5 1 L-5 0 L-1 -1 Z"
                      fill="#38BDF8"
                    />
                  </G>
                  <Circle cx="250" cy="12" r="4.5" fill="#22D3EE" />
                  <Circle cx="250" cy="12" r="2" fill="#020409" />
                </Svg>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* ============================================================ */}
        {/* TRIP PROGRESS CARD                                           */}
        {/* ============================================================ */}
        <View style={styles.progressCard}>
          <Text style={styles.progressCardTitle}>Trip Progress</Text>
          <View style={styles.progressStatusRow}>
            <Text style={styles.progressStatusLabel}>Upcoming</Text>
            <Text style={styles.progressPercentText}>0%</Text>
          </View>

          {/* Progress Bar Track */}
          <View style={styles.progressBarTrack}>
            <View style={[styles.progressBarFill, { width: '4%' }]} />
          </View>

          <View style={styles.progressFooterRow}>
            <Text style={styles.progressFooterText}>▣ Starts Aug 30</Text>
            <Text style={styles.progressFooterText}>◷ 5 days from now</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* FOUR-COLUMN TRIP OVERVIEW CARD                               */}
        {/* ============================================================ */}
        <View style={styles.overviewCard}>
          {/* Col 1: Destination */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="location-outline" size={15} color="#38BDF8" />
            </View>
            <Text style={styles.overviewLabel}>Destination</Text>
            <Text style={[styles.overviewValue, { color: '#38BDF8' }]}>Goa</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Col 2: Country */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
              <Ionicons name="globe-outline" size={15} color="#22D3EE" />
            </View>
            <Text style={styles.overviewLabel}>Country</Text>
            <Text style={[styles.overviewValue, { color: '#22D3EE' }]}>India</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Col 3: Duration */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="calendar-outline" size={15} color="#C084FC" />
            </View>
            <Text style={styles.overviewLabel}>Duration</Text>
            <Text style={[styles.overviewValue, { color: '#C084FC' }]}>5 Days</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Col 4: Status */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
              <Ionicons name="calendar-outline" size={15} color="#34D399" />
            </View>
            <Text style={styles.overviewLabel}>Status</Text>
            <Text style={[styles.overviewValue, { color: '#34D399' }]}>Upcoming</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Trip Timeline                                       */}
        {/* ============================================================ */}
        <View style={styles.sectionGroup}>
          <Text style={styles.sectionHeaderTitle}>Trip Timeline</Text>

          <View style={styles.timelineContinuousCard}>
            {TIMELINE_EVENTS.map((event, index) => {
              const isLast = index === TIMELINE_EVENTS.length - 1;
              return (
                <View key={event.id}>
                  <TouchableOpacity
                    style={styles.timelineRow}
                    onPress={() => navigation.navigate('ItineraryPlanner', { tripId })}
                    activeOpacity={0.7}
                  >
                    {/* Glowing timeline node dot */}
                    <View style={styles.timelineNodeCol}>
                      <View style={styles.timelineNodeDot} />
                      {!isLast && <View style={styles.timelineConnectingLine} />}
                    </View>

                    <Text style={styles.timelineDateLabel}>{event.date}</Text>

                    <View style={[styles.timelineIconBox, { backgroundColor: event.iconBg }]}>
                      <Ionicons
                        name={event.icon as any}
                        size={14}
                        color={event.iconColor}
                        style={event.iconRotate ? { transform: [{ rotate: event.iconRotate as any }] } : undefined}
                      />
                    </View>

                    <View style={styles.timelineContentCol}>
                      <Text style={styles.timelineEventTitle} numberOfLines={1}>
                        {event.title}
                      </Text>
                      <Text style={styles.timelineEventTime}>◷ {event.time}</Text>
                    </View>

                    <Ionicons name="chevron-forward" size={16} color="#64748B" />
                  </TouchableOpacity>

                  {!isLast && <View style={styles.timelineItemDivider} />}
                </View>
              );
            })}
          </View>
        </View>

        {/* ============================================================ */}
        {/* TWO-COLUMN SECTION 1: Reservations + Tickets & Documents     */}
        {/* ============================================================ */}
        <View style={styles.twoColumnRow}>
          {/* Left: Reservations */}
          <View style={styles.columnBlock}>
            <View style={styles.compactGlassCard}>
              <Text style={styles.compactCardTitle}>Reservations</Text>

              {/* Item 1: Hotel */}
              <TouchableOpacity
                style={styles.compactItemRow}
                onPress={() => navigation.navigate('AddEditTrip', { id: tripId })}
                activeOpacity={0.7}
              >
                <View style={[styles.compactIconBox, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                  <Ionicons name="bed-outline" size={13} color="#34D399" />
                </View>
                <View style={styles.compactInfoCol}>
                  <Text style={styles.compactMainText}>The Oberoi Goa</Text>
                  <Text style={styles.compactSubText}>Aug 30 – Sep 03</Text>
                  <Text style={styles.compactSubText}>5 nights</Text>
                  <Text style={styles.confirmedPillText}>● Confirmed</Text>
                </View>
                <Ionicons name="chevron-forward" size={13} color="#64748B" style={styles.compactChevron} />
              </TouchableOpacity>

              <View style={styles.compactDivider} />

              {/* Item 2: Flight */}
              <TouchableOpacity
                style={styles.compactItemRow}
                onPress={() => navigation.navigate('AddEditTrip', { id: tripId })}
                activeOpacity={0.7}
              >
                <View style={[styles.compactIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                  <Ionicons name="airplane-outline" size={13} color="#38BDF8" />
                </View>
                <View style={styles.compactInfoCol}>
                  <Text style={styles.compactMainText}>Lucknow → Goa</Text>
                  <Text style={styles.compactSubText}>Aug 30 · 07:30 AM</Text>
                  <Text style={styles.confirmedPillText}>● Confirmed</Text>
                </View>
                <Ionicons name="chevron-forward" size={13} color="#64748B" style={styles.compactChevron} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Right: Tickets & Documents */}
          <View style={styles.columnBlock}>
            <View style={styles.compactGlassCard}>
              <Text style={styles.compactCardTitle}>Tickets & Documents</Text>

              {/* Item 1: Flight Ticket */}
              <TouchableOpacity
                style={styles.compactItemRow}
                onPress={() => navigation.navigate('DocumentDashboard')}
                activeOpacity={0.7}
              >
                <View style={[styles.compactIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                  <Ionicons name="ticket-outline" size={13} color="#38BDF8" />
                </View>
                <View style={styles.compactInfoCol}>
                  <Text style={styles.compactMainText}>Flight Ticket</Text>
                  <Text style={styles.compactSubText}>Lucknow → Goa</Text>
                  <Text style={styles.compactSubText}>Aug 30</Text>
                  <View style={styles.boardingPassPill}>
                    <Text style={styles.boardingPassText}>Boarding Pass</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={13} color="#64748B" style={styles.compactChevron} />
              </TouchableOpacity>

              <View style={styles.compactDivider} />

              {/* Item 2: Hotel Confirmation */}
              <TouchableOpacity
                style={styles.compactItemRow}
                onPress={() => navigation.navigate('DocumentDashboard')}
                activeOpacity={0.7}
              >
                <View style={[styles.compactIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                  <Ionicons name="document-text-outline" size={13} color="#C084FC" />
                </View>
                <View style={styles.compactInfoCol}>
                  <Text style={styles.compactMainText}>Hotel Confirmation</Text>
                  <Text style={styles.compactSubText}>The Oberoi Goa</Text>
                  <Text style={styles.compactSubText}>Aug 30 – Sep 03</Text>
                  <View style={styles.reservationDocPill}>
                    <Text style={styles.reservationDocText}>Reservation</Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={13} color="#64748B" style={styles.compactChevron} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* TWO-COLUMN SECTION 2: Trip Expenses + Packing List           */}
        {/* ============================================================ */}
        <View style={styles.twoColumnRow}>
          {/* Left: Trip Expenses */}
          <View style={styles.columnBlock}>
            <TouchableOpacity
              style={styles.compactGlassCard}
              onPress={() => navigation.navigate('FinanceDashboard')}
              activeOpacity={0.8}
            >
              <Text style={styles.compactCardTitle}>Trip Expenses</Text>
              <Text style={styles.expenseAmountText}>₹24,500</Text>
              <Text style={styles.expenseSubText}>Total estimated</Text>

              {/* Multi-color segmented expense bar */}
              <View style={styles.expenseSegmentedBar}>
                <View style={[styles.segment, { width: '49%', backgroundColor: '#8B5CF6' }]} />
                <View style={[styles.segment, { width: '26%', backgroundColor: '#3B82F6' }]} />
                <View style={[styles.segment, { width: '15%', backgroundColor: '#22D3EE' }]} />
                <View style={[styles.segment, { width: '10%', backgroundColor: '#F59E0B' }]} />
              </View>

              {/* Expense Legend Grid */}
              <View style={styles.expenseLegendGrid}>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: '#8B5CF6' }]} />
                  <Text style={styles.legendLabel}>Stay</Text>
                  <Text style={styles.legendVal}>₹12,000</Text>
                </View>

                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: '#3B82F6' }]} />
                  <Text style={styles.legendLabel}>Travel</Text>
                  <Text style={styles.legendVal}>₹6,500</Text>
                </View>

                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: '#22D3EE' }]} />
                  <Text style={styles.legendLabel}>Food</Text>
                  <Text style={styles.legendVal}>₹3,500</Text>
                </View>

                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: '#F59E0B' }]} />
                  <Text style={styles.legendLabel}>Activities</Text>
                  <Text style={styles.legendVal}>₹2,500</Text>
                </View>
              </View>

              <View style={styles.expenseFooterRow}>
                <Text style={styles.expenseFooterText}>₹24,500 estimated</Text>
                <Text style={styles.expenseFooterText}>₹0 spent</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Right: Packing List */}
          <View style={styles.columnBlock}>
            <View style={styles.compactGlassCard}>
              <Text style={styles.compactCardTitle}>Packing List</Text>

              <View style={styles.packingHeaderRow}>
                <Text style={styles.packingCountText}>
                  {packedCount} / {totalPackingCount} packed
                </Text>
                <Text style={styles.packingPercentText}>{packingPercent}%</Text>
              </View>

              {/* Progress Bar */}
              <View style={styles.packingProgressTrack}>
                <View style={[styles.packingProgressFill, { width: `${packingPercent}%` }]} />
              </View>

              {/* Checklist Items */}
              <View style={styles.packingListContainer}>
                {packingItems.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.packingItemRow}
                    onPress={() => togglePackingItem(item.id)}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.checkboxSquare, item.packed && styles.checkboxSquareActive]}>
                      {item.packed && <Ionicons name="checkmark" size={11} color="#020409" />}
                    </View>
                    <Text
                      style={[styles.packingItemText, item.packed && styles.packingItemTextDone]}
                      numberOfLines={1}
                    >
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity
                style={styles.viewPackingListBtn}
                onPress={() => navigation.navigate('BucketList')}
                activeOpacity={0.7}
              >
                <Text style={styles.viewPackingListText}>View Packing List →</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Quick Actions                                       */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.quickActionsTitle}>Quick Actions</Text>

          <View style={styles.quickActionsGrid}>
            {/* Action 1: Add Reservation */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('AddEditTrip', { id: tripId })}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="calendar-outline" size={16} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionText}>+ Add Reservation</Text>
            </TouchableOpacity>

            {/* Action 2: Add Expense */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('AddEditPayment')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="wallet-outline" size={16} color="#C084FC" />
              </View>
              <Text style={styles.quickActionText}>+ Add Expense</Text>
            </TouchableOpacity>

            {/* Action 3: Packing List */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('BucketList')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                <Ionicons name="checkbox-outline" size={16} color="#34D399" />
              </View>
              <Text style={styles.quickActionText}>Packing List</Text>
            </TouchableOpacity>

            {/* Action 4: Add Activity */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('ItineraryPlanner', { tripId })}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <Ionicons name="sparkles-outline" size={16} color="#F59E0B" />
              </View>
              <Text style={styles.quickActionText}>+ Add Activity</Text>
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
            <Text style={styles.moreMenuTitle}>Goa Trip Options</Text>

            <TouchableOpacity
              style={styles.moreMenuItem}
              onPress={() => {
                setMoreMenuVisible(false);
                navigation.navigate('AddEditTrip', { id: tripId });
              }}
            >
              <Ionicons name="pencil-outline" size={18} color="#38BDF8" style={{ marginRight: 12 }} />
              <Text style={styles.moreMenuItemText}>Edit Trip</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.moreMenuItem}
              onPress={() => {
                setMoreMenuVisible(false);
                showToast('Trip link copied', 'info');
              }}
            >
              <Ionicons name="share-social-outline" size={18} color="#C084FC" style={{ marginRight: 12 }} />
              <Text style={styles.moreMenuItemText}>Share Trip</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.moreMenuItem}
              onPress={() => {
                setMoreMenuVisible(false);
                showToast('Trip duplicated', 'success');
              }}
            >
              <Ionicons name="copy-outline" size={18} color="#34D399" style={{ marginRight: 12 }} />
              <Text style={styles.moreMenuItemText}>Duplicate Trip</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.moreMenuItem}
              onPress={() => {
                setMoreMenuVisible(false);
                showToast('Trip archived', 'info');
              }}
            >
              <Ionicons name="archive-outline" size={18} color="#F59E0B" style={{ marginRight: 12 }} />
              <Text style={styles.moreMenuItemText}>Archive Trip</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.moreMenuItem, { borderBottomWidth: 0 }]}
              onPress={handleDeleteTrip}
            >
              <Ionicons name="trash-outline" size={18} color="#F87171" style={{ marginRight: 12 }} />
              <Text style={[styles.moreMenuItemText, { color: '#F87171' }]}>Delete Trip</Text>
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
  travelBadgeContainer: {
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
  },
  heroImageBg: {
    width: '100%',
  },
  heroImageRadius: {
    borderRadius: 20,
  },
  heroOverlay: {
    padding: 16,
    backgroundColor: 'rgba(2, 6, 23, 0.65)',
  },
  heroContentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroLeftDetails: {
    flex: 1,
  },
  heroDestinationTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.5,
    marginBottom: 2,
  },
  heroCountryText: {
    fontSize: 13,
    color: '#E2E8F0',
    fontWeight: '500',
    marginBottom: 2,
  },
  heroDateMeta: {
    fontSize: 12.5,
    color: '#CBD5E1',
    marginBottom: 2,
  },
  heroDurationMeta: {
    fontSize: 12,
    color: '#CBD5E1',
    marginBottom: 8,
  },
  heroStatusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(52, 211, 153, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.4)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  heroStatusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34D399',
    marginRight: 5,
  },
  heroStatusText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#34D399',
  },
  heroCountdownContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  countdownRing: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: '#38BDF8',
    backgroundColor: 'rgba(8, 20, 40, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 6,
  },
  countdownNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F5F7FF',
    lineHeight: 26,
  },
  countdownDays: {
    fontSize: 11,
    fontWeight: '500',
    color: '#E2E8F0',
  },
  countdownToGo: {
    fontSize: 9.5,
    color: '#94A3B8',
  },
  flightPathContainer: {
    marginTop: 8,
    marginBottom: -4,
  },

  /* Trip Progress Card */
  progressCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 14,
    marginBottom: 14,
  },
  progressCardTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 6,
  },
  progressStatusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressStatusLabel: {
    fontSize: 12.5,
    color: '#38BDF8',
    fontWeight: '500',
  },
  progressPercentText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#38BDF8',
  },
  progressBarTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#38BDF8',
    borderRadius: 3,
  },
  progressFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressFooterText: {
    fontSize: 11.5,
    color: '#94A3B8',
  },

  /* Four-Column Overview Card */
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
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  overviewLabel: {
    fontSize: 10.5,
    color: '#9CA6B8',
    marginBottom: 2,
  },
  overviewValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  overviewDivider: {
    width: 1,
    height: 38,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },

  /* Section Title */
  sectionGroup: {
    marginBottom: 14,
  },
  sectionHeaderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 10,
  },

  /* Timeline Continuous Card */
  timelineContinuousCard: {
    borderRadius: 20,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
  },
  timelineNodeCol: {
    width: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    position: 'relative',
    height: 20,
  },
  timelineNodeDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#22D3EE',
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 2,
  },
  timelineConnectingLine: {
    position: 'absolute',
    top: 10,
    bottom: -32,
    width: 1.5,
    backgroundColor: 'rgba(34, 211, 238, 0.35)',
    zIndex: 1,
  },
  timelineDateLabel: {
    width: 52,
    fontSize: 12,
    fontWeight: '600',
    color: '#38BDF8',
  },
  timelineIconBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  timelineContentCol: {
    flex: 1,
  },
  timelineEventTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  timelineEventTime: {
    fontSize: 11,
    color: '#94A3B8',
  },
  timelineItemDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },

  /* Two-Column Rows */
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
    marginBottom: 8,
  },
  compactItemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 3,
  },
  compactIconBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
    marginTop: 2,
  },
  compactInfoCol: {
    flex: 1,
    marginRight: 2,
  },
  compactMainText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 1,
    lineHeight: 15,
  },
  compactSubText: {
    fontSize: 10,
    color: '#94A3B8',
    lineHeight: 13,
  },
  confirmedPillText: {
    fontSize: 10,
    color: '#34D399',
    fontWeight: '600',
    marginTop: 2,
  },
  boardingPassPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(56, 189, 248, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.35)',
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 2,
    marginTop: 3,
  },
  boardingPassText: {
    fontSize: 9,
    color: '#38BDF8',
    fontWeight: '600',
  },
  reservationDocPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(168, 85, 247, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.35)',
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 2,
    marginTop: 3,
  },
  reservationDocText: {
    fontSize: 9,
    color: '#C084FC',
    fontWeight: '600',
  },
  compactChevron: {
    marginTop: 2,
  },
  compactDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginVertical: 6,
  },

  /* Expenses Details */
  expenseAmountText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.5,
  },
  expenseSubText: {
    fontSize: 10,
    color: '#94A3B8',
    marginBottom: 6,
  },
  expenseSegmentedBar: {
    flexDirection: 'row',
    height: 5,
    borderRadius: 2.5,
    overflow: 'hidden',
    marginBottom: 8,
  },
  segment: {
    height: '100%',
  },
  expenseLegendGrid: {
    gap: 3,
    marginBottom: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  legendDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginRight: 4,
  },
  legendLabel: {
    flex: 1,
    fontSize: 10,
    color: '#94A3B8',
  },
  legendVal: {
    fontSize: 10,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  expenseFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 5,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.06)',
  },
  expenseFooterText: {
    fontSize: 9.5,
    color: '#94A3B8',
  },

  /* Packing List */
  packingHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  packingCountText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#38BDF8',
  },
  packingPercentText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#38BDF8',
  },
  packingProgressTrack: {
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    marginBottom: 6,
  },
  packingProgressFill: {
    height: '100%',
    backgroundColor: '#38BDF8',
    borderRadius: 2.5,
  },
  packingListContainer: {
    gap: 5,
    marginBottom: 8,
  },
  packingItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxSquare: {
    width: 13,
    height: 13,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 5,
  },
  checkboxSquareActive: {
    backgroundColor: '#34D399',
    borderColor: '#34D399',
  },
  packingItemText: {
    fontSize: 10.5,
    color: '#CBD5E1',
    flex: 1,
  },
  packingItemTextDone: {
    color: '#94A3B8',
  },
  viewPackingListBtn: {
    marginTop: 'auto',
    paddingTop: 3,
  },
  viewPackingListText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#38BDF8',
  },

  /* Quick Actions */
  quickActionsSection: {
    marginBottom: 10,
  },
  quickActionsTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 10,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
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
