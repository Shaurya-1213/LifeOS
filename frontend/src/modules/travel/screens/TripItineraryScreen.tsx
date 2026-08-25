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

import { useTrip } from '../api/hooks';

// Date selector tabs matching UI-22
const DATES = [
  { id: 'd1', month: 'Aug', day: '30', weekday: 'Fri', fullDay: 'Friday, August 30', subtitle: 'Arrival & Check-in' },
  { id: 'd2', month: 'Aug', day: '31', weekday: 'Sat', fullDay: 'Saturday, August 31', subtitle: 'Beach & Resort Day' },
  { id: 'd3', month: 'Sep', day: '01', weekday: 'Sun', fullDay: 'Sunday, September 01', subtitle: 'North Goa Exploration' },
  { id: 'd4', month: 'Sep', day: '02', weekday: 'Mon', fullDay: 'Monday, September 02', subtitle: 'Free Day' },
  { id: 'd5', month: 'Sep', day: '03', weekday: 'Tue', fullDay: 'Tuesday, September 03', subtitle: 'Return Journey' },
];

// Day 1 Activities (Aug 30)
const AUG_30_ACTIVITIES = [
  {
    id: 'act_1',
    time: '10:30',
    period: 'AM',
    timeColor: '#38BDF8',
    nodeColor: '#38BDF8',
    icon: 'airplane',
    iconRotate: '-35deg',
    iconBg: 'rgba(56, 189, 248, 0.15)',
    iconColor: '#38BDF8',
    title: 'Arrival in Goa',
    subtitle: 'Lucknow → Goa',
    pillText: 'Flight',
    pillColor: '#38BDF8',
    pillBg: 'rgba(56, 189, 248, 0.15)',
    pillBorder: 'rgba(56, 189, 248, 0.35)',
  },
  {
    id: 'act_2',
    time: '12:30',
    period: 'PM',
    timeColor: '#34D399',
    nodeColor: '#34D399',
    icon: 'bed-outline',
    iconBg: 'rgba(52, 211, 153, 0.15)',
    iconColor: '#34D399',
    title: 'Hotel Check-in',
    subtitle: 'The Oberoi Goa',
    pillText: 'Reservation',
    pillColor: '#34D399',
    pillBg: 'rgba(52, 211, 153, 0.15)',
    pillBorder: 'rgba(52, 211, 153, 0.35)',
  },
  {
    id: 'act_3',
    time: '02:00',
    period: 'PM',
    timeColor: '#F59E0B',
    nodeColor: '#F59E0B',
    icon: 'restaurant-outline',
    iconBg: 'rgba(245, 158, 11, 0.15)',
    iconColor: '#F59E0B',
    title: 'Lunch & Relax',
    subtitle: 'Beachside restaurant',
  },
  {
    id: 'act_4',
    time: '05:30',
    period: 'PM',
    timeColor: '#C084FC',
    nodeColor: '#C084FC',
    icon: 'leaf-outline',
    iconBg: 'rgba(168, 85, 247, 0.15)',
    iconColor: '#C084FC',
    title: 'Sunset Beach Walk',
    subtitle: 'Baga Beach',
  },
];

// Upcoming days list matching UI-22
const UPCOMING_DAYS = [
  {
    id: 'up_1',
    month: 'Aug',
    day: '31',
    weekday: 'Sat',
    icon: 'leaf-outline',
    iconBg: 'rgba(168, 85, 247, 0.15)',
    iconColor: '#C084FC',
    title: 'Beach & Resort Day',
    subtitle: '3 activities',
  },
  {
    id: 'up_2',
    month: 'Sep',
    day: '01',
    weekday: 'Sun',
    icon: 'location-outline',
    iconBg: 'rgba(56, 189, 248, 0.15)',
    iconColor: '#38BDF8',
    title: 'North Goa Exploration',
    subtitle: '4 activities',
  },
  {
    id: 'up_3',
    month: 'Sep',
    day: '02',
    weekday: 'Mon',
    icon: 'glasses-outline',
    iconBg: 'rgba(34, 211, 238, 0.15)',
    iconColor: '#22D3EE',
    title: 'Free Day',
    subtitle: '2 activities',
  },
  {
    id: 'up_4',
    month: 'Sep',
    day: '03',
    weekday: 'Tue',
    icon: 'airplane',
    iconRotate: '-35deg',
    iconBg: 'rgba(56, 189, 248, 0.15)',
    iconColor: '#38BDF8',
    title: 'Return Journey',
    subtitle: '1 activity',
  },
];

export function TripItineraryScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const tripId = route.params?.tripId || route.params?.id || 'trip_goa';

  const { data: _trip } = useTrip(tripId);
  const [selectedDateId, setSelectedDateId] = useState('d1');

  const selectedDate = DATES.find((d) => d.id === selectedDateId) || DATES[0];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow (Cyan / Deep Blue Glow) */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={400}>
          <Defs>
            <SvgLinearGradient id="itineraryAmbientGrad" x1="0.75" y1="0" x2="0.95" y2="0.95">
              <Stop offset="0%" stopColor="#0369A1" stopOpacity="0.4" />
              <Stop offset="50%" stopColor="#1E1B4B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={400} fill="url(#itineraryAmbientGrad)" />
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
        {/* HEADER: Back Button + Travel Badge + Title + Add (+) Button */}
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

          {/* Center Title with Neon Travel Badge */}
          <View style={styles.headerCenterRow}>
            <View style={styles.travelBadgeContainer}>
              <Ionicons name="airplane" size={22} color="#38BDF8" style={{ transform: [{ rotate: '-35deg' }] }} />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Goa</Text>
              <Text style={styles.headerSubtitle}>Aug 30 – Sep 03 · 5 days</Text>
            </View>
          </View>

          {/* Add (+) Button */}
          <TouchableOpacity
            style={styles.headerSquareBtn}
            onPress={() => navigation.navigate('AddEditTrip', { id: tripId })}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add activity"
          >
            <Ionicons name="add" size={24} color="#38BDF8" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* HERO CARD: Goa Itinerary + Horizontal Progress Timeline      */}
        {/* ============================================================ */}
        <View style={styles.heroCard}>
          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80' }}
            style={styles.heroImageBg}
            imageStyle={styles.heroImageRadius}
          >
            <View style={styles.heroOverlay}>
              <View style={styles.heroTopRow}>
                {/* Left Details */}
                <View style={styles.heroLeftDetails}>
                  <Text style={styles.heroTitle}>Goa Itinerary</Text>
                  <Text style={styles.heroSubtitle}>5 days · 4 planned activities</Text>
                  <View style={styles.heroStatusPill}>
                    <View style={styles.heroStatusDot} />
                    <Text style={styles.heroStatusText}>Upcoming</Text>
                  </View>
                </View>

                {/* Right Circular Countdown */}
                <View style={styles.countdownRing}>
                  <Text style={styles.countdownNumber}>5</Text>
                  <Text style={styles.countdownDays}>days</Text>
                  <Text style={styles.countdownToGo}>to go</Text>
                </View>
              </View>

              {/* Horizontal Timeline Bar Across Bottom */}
              <View style={styles.heroTimelineWrapper}>
                <View style={styles.heroTimelineTrack}>
                  {/* Highlighted segment between node 1 and 2 */}
                  <View style={styles.heroActiveTrackFill} />
                </View>

                <View style={styles.heroTimelineNodesRow}>
                  {DATES.map((d, index) => {
                    const isFirst = index === 0;
                    return (
                      <View key={d.id} style={styles.heroNodeItem}>
                        <View style={[styles.heroNodeDot, isFirst && styles.heroNodeDotActive]}>
                          {isFirst && <View style={styles.heroInnerActiveDot} />}
                        </View>
                        <Text style={[styles.heroNodeLabel, isFirst && styles.heroNodeLabelActive]}>
                          {`${d.month} ${d.day}`}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* ============================================================ */}
        {/* DATE SELECTOR (5 Horizontal Cards)                           */}
        {/* ============================================================ */}
        <View style={styles.dateSelectorRow}>
          {DATES.map((d) => {
            const isSelected = d.id === selectedDateId;
            return (
              <TouchableOpacity
                key={d.id}
                style={[styles.dateCard, isSelected && styles.dateCardSelected]}
                onPress={() => setSelectedDateId(d.id)}
                activeOpacity={0.7}
              >
                <Text style={[styles.dateCardMonth, isSelected && styles.dateCardMonthSelected]}>
                  {d.month}
                </Text>
                <Text style={[styles.dateCardDay, isSelected && styles.dateCardDaySelected]}>
                  {d.day}
                </Text>
                <Text style={[styles.dateCardWeekday, isSelected && styles.dateCardWeekdaySelected]}>
                  {d.weekday}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* SELECTED DAY HEADER                                          */}
        {/* ============================================================ */}
        <View style={styles.dayHeaderRow}>
          <View style={styles.dayHeaderLeft}>
            <View style={styles.dayAirplaneBadge}>
              <Ionicons name="airplane" size={12} color="#38BDF8" style={{ transform: [{ rotate: '-35deg' }] }} />
            </View>
            <View style={styles.dayHeaderTextCol}>
              <Text style={styles.dayHeaderTitle}>{selectedDate.fullDay}</Text>
              <Text style={styles.dayHeaderSubtitle}>{selectedDate.subtitle}</Text>
            </View>
          </View>

          <View style={styles.activityCountPill}>
            <Text style={styles.activityCountText}>
              {selectedDateId === 'd1' ? '1 activity' : '3 activities'}
            </Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* MAIN ITINERARY TIMELINE (4 Activity Cards)                   */}
        {/* ============================================================ */}
        <View style={styles.activitiesContainer}>
          {AUG_30_ACTIVITIES.map((act, index) => {
            const isLast = index === AUG_30_ACTIVITIES.length - 1;
            return (
              <View key={act.id} style={styles.activityItemWrapper}>
                {/* Left Vertical Timeline & Time Column */}
                <View style={styles.timelineLeftColumn}>
                  <View style={styles.timelineNodeBox}>
                    <View style={[styles.timelineGlowDot, { backgroundColor: act.nodeColor, shadowColor: act.nodeColor }]} />
                    {!isLast && <View style={styles.timelineTrackLine} />}
                  </View>
                  <View style={styles.timeLabelContainer}>
                    <Text style={[styles.timeNumber, { color: act.timeColor }]}>{act.time}</Text>
                    <Text style={[styles.timePeriod, { color: act.timeColor }]}>{act.period}</Text>
                  </View>
                </View>

                {/* Activity Glass Card */}
                <TouchableOpacity
                  style={styles.activityCard}
                  onPress={() => navigation.navigate('TripDetails', { id: tripId })}
                  activeOpacity={0.7}
                >
                  <View style={[styles.activityIconBox, { backgroundColor: act.iconBg }]}>
                    <Ionicons
                      name={act.icon as any}
                      size={16}
                      color={act.iconColor}
                      style={act.iconRotate ? { transform: [{ rotate: act.iconRotate as any }] } : undefined}
                    />
                  </View>

                  <View style={styles.activityInfoCol}>
                    <Text style={styles.activityTitle} numberOfLines={1}>
                      {act.title}
                    </Text>
                    <Text style={styles.activitySubtitle} numberOfLines={1}>
                      {act.subtitle}
                    </Text>
                    {act.pillText && (
                      <View
                        style={[
                          styles.activityStatusPill,
                          {
                            backgroundColor: act.pillBg,
                            borderColor: act.pillBorder,
                          },
                        ]}
                      >
                        <Text style={[styles.activityStatusPillText, { color: act.pillColor }]}>
                          {act.pillText}
                        </Text>
                      </View>
                    )}
                  </View>

                  <Ionicons name="chevron-forward" size={16} color="#64748B" style={styles.activityChevron} />
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* DAY SUMMARY CARD                                             */}
        {/* ============================================================ */}
        <View style={styles.daySummaryCard}>
          <Text style={styles.daySummaryTitle}>Day Summary</Text>

          <View style={styles.summaryColsRow}>
            {/* Col 1: Activities */}
            <View style={styles.summaryCol}>
              <View style={[styles.summaryIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="calendar-outline" size={15} color="#38BDF8" />
              </View>
              <Text style={styles.summaryCount}>4</Text>
              <Text style={styles.summaryLabel}>Activities</Text>
            </View>

            <View style={styles.summaryDivider} />

            {/* Col 2: Reservation */}
            <View style={styles.summaryCol}>
              <View style={[styles.summaryIconBox, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                <Ionicons name="bed-outline" size={15} color="#34D399" />
              </View>
              <Text style={styles.summaryCount}>1</Text>
              <Text style={styles.summaryLabel}>Reservation</Text>
            </View>

            <View style={styles.summaryDivider} />

            {/* Col 3: Flight */}
            <View style={styles.summaryCol}>
              <View style={[styles.summaryIconBox, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="airplane-outline" size={15} color="#22D3EE" />
              </View>
              <Text style={styles.summaryCount}>1</Text>
              <Text style={styles.summaryLabel}>Flight</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Upcoming Days                                       */}
        {/* ============================================================ */}
        <View style={styles.sectionGroup}>
          <Text style={styles.sectionTitle}>Upcoming Days</Text>

          <View style={styles.upcomingDaysCard}>
            {UPCOMING_DAYS.map((day, index) => {
              const isLast = index === UPCOMING_DAYS.length - 1;
              return (
                <View key={day.id}>
                  <TouchableOpacity
                    style={styles.upcomingDayRow}
                    onPress={() => setSelectedDateId(`d${index + 2}`)}
                    activeOpacity={0.7}
                  >
                    {/* Left Date Column */}
                    <View style={styles.upcomingDateCol}>
                      <Text style={styles.upcomingDateMonth}>{day.month}</Text>
                      <Text style={styles.upcomingDateDay}>{day.day}</Text>
                      <Text style={styles.upcomingDateWeekday}>{day.weekday}</Text>
                    </View>

                    <View style={styles.upcomingVerticalDivider} />

                    {/* Icon */}
                    <View style={[styles.upcomingIconBox, { backgroundColor: day.iconBg }]}>
                      <Ionicons
                        name={day.icon as any}
                        size={15}
                        color={day.iconColor}
                        style={day.iconRotate ? { transform: [{ rotate: day.iconRotate as any }] } : undefined}
                      />
                    </View>

                    {/* Content */}
                    <View style={styles.upcomingContentCol}>
                      <Text style={styles.upcomingDayTitle} numberOfLines={1}>
                        {day.title}
                      </Text>
                      <Text style={styles.upcomingDaySubtitle} numberOfLines={1}>
                        {day.subtitle}
                      </Text>
                    </View>

                    <Ionicons name="chevron-forward" size={16} color="#64748B" />
                  </TouchableOpacity>
                  {!isLast && <View style={styles.upcomingRowDivider} />}
                </View>
              );
            })}
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Quick Actions                                       */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>

          <View style={styles.quickActionsGrid}>
            {/* Action 1: Add Activity */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('AddEditTrip', { id: tripId })}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="add-circle-outline" size={16} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionText}>+ Add Activity</Text>
            </TouchableOpacity>

            {/* Action 2: Add Reservation */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('AddEditTrip', { id: tripId })}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="calendar-outline" size={16} color="#C084FC" />
              </View>
              <Text style={styles.quickActionText}>+ Add Reservation</Text>
            </TouchableOpacity>

            {/* Action 3: Add Expense */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('AddEditPayment')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                <Ionicons name="wallet-outline" size={16} color="#34D399" />
              </View>
              <Text style={styles.quickActionText}>+ Add Expense</Text>
            </TouchableOpacity>

            {/* Action 4: Packing List */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('BucketList')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <Ionicons name="checkbox-outline" size={16} color="#F59E0B" />
              </View>
              <Text style={styles.quickActionText}>Packing List</Text>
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
    height: 400,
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
    padding: 14,
    backgroundColor: 'rgba(2, 6, 23, 0.65)',
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  heroLeftDetails: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.4,
    marginBottom: 2,
  },
  heroSubtitle: {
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
  countdownRing: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: '#38BDF8',
    backgroundColor: 'rgba(8, 20, 40, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 5,
  },
  countdownNumber: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F5F7FF',
    lineHeight: 24,
  },
  countdownDays: {
    fontSize: 10.5,
    fontWeight: '500',
    color: '#E2E8F0',
  },
  countdownToGo: {
    fontSize: 9,
    color: '#94A3B8',
  },

  /* Hero Horizontal Timeline */
  heroTimelineWrapper: {
    position: 'relative',
    paddingTop: 8,
  },
  heroTimelineTrack: {
    position: 'absolute',
    top: 14,
    left: 12,
    right: 12,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  heroActiveTrackFill: {
    width: '25%',
    height: '100%',
    backgroundColor: '#38BDF8',
  },
  heroTimelineNodesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroNodeItem: {
    alignItems: 'center',
  },
  heroNodeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    backgroundColor: 'rgba(10, 16, 26, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  heroNodeDotActive: {
    borderColor: '#38BDF8',
    backgroundColor: '#0284C7',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 4,
  },
  heroInnerActiveDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#F5F7FF',
  },
  heroNodeLabel: {
    fontSize: 10,
    color: '#94A3B8',
    fontWeight: '500',
  },
  heroNodeLabelActive: {
    color: '#38BDF8',
    fontWeight: '600',
  },

  /* Date Selector (5 Cards) */
  dateSelectorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 14,
  },
  dateCard: {
    flex: 1,
    borderRadius: 14,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateCardSelected: {
    borderColor: '#38BDF8',
    backgroundColor: 'rgba(8, 28, 54, 0.85)',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 6,
    elevation: 3,
  },
  dateCardMonth: {
    fontSize: 10.5,
    color: '#94A3B8',
    fontWeight: '500',
    marginBottom: 1,
  },
  dateCardMonthSelected: {
    color: '#38BDF8',
  },
  dateCardDay: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  dateCardDaySelected: {
    color: '#F5F7FF',
  },
  dateCardWeekday: {
    fontSize: 10,
    color: '#94A3B8',
  },
  dateCardWeekdaySelected: {
    color: '#38BDF8',
    fontWeight: '600',
  },

  /* Selected Day Header */
  dayHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  dayHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dayAirplaneBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  dayHeaderTextCol: {
    justifyContent: 'center',
  },
  dayHeaderTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  dayHeaderSubtitle: {
    fontSize: 11.5,
    color: '#9CA6B8',
    marginTop: 1,
  },
  activityCountPill: {
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.35)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  activityCountText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#38BDF8',
  },

  /* Main Itinerary Timeline Activities */
  activitiesContainer: {
    marginBottom: 14,
    gap: 8,
  },
  activityItemWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timelineLeftColumn: {
    width: 58,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 6,
    height: '100%',
  },
  timelineNodeBox: {
    width: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    position: 'relative',
    marginRight: 6,
  },
  timelineGlowDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.85,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 2,
  },
  timelineTrackLine: {
    position: 'absolute',
    top: '50%',
    bottom: -36,
    width: 1.5,
    backgroundColor: 'rgba(56, 189, 248, 0.35)',
    zIndex: 1,
  },
  timeLabelContainer: {
    alignItems: 'flex-start',
  },
  timeNumber: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  timePeriod: {
    fontSize: 9.5,
    fontWeight: '600',
  },
  activityCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  activityIconBox: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  activityInfoCol: {
    flex: 1,
    justifyContent: 'center',
  },
  activityTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  activitySubtitle: {
    fontSize: 11,
    color: '#94A3B8',
    marginBottom: 2,
  },
  activityStatusPill: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 1,
    marginTop: 2,
  },
  activityStatusPillText: {
    fontSize: 9,
    fontWeight: '600',
  },
  activityChevron: {
    marginLeft: 4,
  },

  /* Day Summary Card */
  daySummaryCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 14,
    marginBottom: 14,
  },
  daySummaryTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 12,
  },
  summaryColsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryIconBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  summaryCount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  summaryLabel: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '500',
  },
  summaryDivider: {
    width: 1,
    height: 42,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },

  /* Upcoming Days Section */
  sectionGroup: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 10,
  },
  upcomingDaysCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  upcomingDayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  upcomingDateCol: {
    width: 32,
    alignItems: 'center',
  },
  upcomingDateMonth: {
    fontSize: 9.5,
    color: '#94A3B8',
  },
  upcomingDateDay: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  upcomingDateWeekday: {
    fontSize: 9.5,
    color: '#94A3B8',
  },
  upcomingVerticalDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginHorizontal: 10,
  },
  upcomingIconBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  upcomingContentCol: {
    flex: 1,
    justifyContent: 'center',
  },
  upcomingDayTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  upcomingDaySubtitle: {
    fontSize: 11,
    color: '#94A3B8',
  },
  upcomingRowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },

  /* Quick Actions Grid */
  quickActionsSection: {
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
});
