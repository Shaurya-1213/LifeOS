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

import { useTrips } from '../api/hooks';

// Data model for Trips matching UI-20 reference
interface TripItem {
  id: string;
  title: string;
  dates: string;
  durationText: string;
  statusType: 'upcoming' | 'active' | 'completed' | 'cancelled';
  statusLabel?: string;
  statusColor?: string;
  statusBg?: string;
  statusBorder?: string;
  thumbnail: string;
  progressPercent?: number;
}

const INITIAL_TRIPS: TripItem[] = [
  // Upcoming
  {
    id: 'trip_goa',
    title: 'Goa',
    dates: 'Aug 30 – Sep 03',
    durationText: '5 days',
    statusType: 'upcoming',
    statusLabel: '5 days to go',
    statusColor: '#34D399',
    statusBg: 'rgba(52, 211, 153, 0.15)',
    statusBorder: 'rgba(52, 211, 153, 0.35)',
    thumbnail: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 'trip_manali',
    title: 'Manali',
    dates: 'Sep 18 – Sep 23',
    durationText: '6 days',
    statusType: 'upcoming',
    statusLabel: '23 days to go',
    statusColor: '#38BDF8',
    statusBg: 'rgba(56, 189, 248, 0.15)',
    statusBorder: 'rgba(56, 189, 248, 0.35)',
    thumbnail: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 'trip_jaipur',
    title: 'Jaipur',
    dates: 'Oct 10 – Oct 14',
    durationText: '5 days',
    statusType: 'upcoming',
    statusLabel: '45 days to go',
    statusColor: '#38BDF8',
    statusBg: 'rgba(56, 189, 248, 0.15)',
    statusBorder: 'rgba(56, 189, 248, 0.35)',
    thumbnail: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=300&auto=format&fit=crop&q=80',
  },
  // Active
  {
    id: 'trip_delhi',
    title: 'Delhi Work Trip',
    dates: 'Aug 22 – Aug 27',
    durationText: 'Day 4 of 6',
    statusType: 'active',
    statusLabel: 'Active',
    statusColor: '#34D399',
    statusBg: 'rgba(52, 211, 153, 0.15)',
    statusBorder: 'rgba(52, 211, 153, 0.35)',
    thumbnail: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=300&auto=format&fit=crop&q=80',
    progressPercent: 66,
  },
  // Past
  {
    id: 'trip_goa_past',
    title: 'Goa Trip',
    dates: 'Aug 12 – Aug 16',
    durationText: 'Completed',
    statusType: 'completed',
    statusLabel: 'Completed',
    statusColor: '#34D399',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 'trip_lucknow',
    title: 'Lucknow → Delhi',
    dates: 'Aug 02 – Aug 04',
    durationText: 'Completed',
    statusType: 'completed',
    statusLabel: 'Completed',
    statusColor: '#34D399',
    thumbnail: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=300&auto=format&fit=crop&q=80',
  },
];

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
  { id: 'cancelled', label: 'Cancelled' },
];

export function TripListScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  // Backend trips integration
  const { data: _backendTrips } = useTrips();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Filter trips based on search query & selected category filter
  const filteredTrips = useMemo(() => {
    return INITIAL_TRIPS.filter((trip) => {
      // Category Tab Filter
      if (selectedFilter !== 'all' && trip.statusType !== selectedFilter) {
        return false;
      }

      // Search Query Filter
      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = trip.title.toLowerCase().includes(q);
        const matchesDates = trip.dates.toLowerCase().includes(q);
        return matchesTitle || matchesDates;
      }

      return true;
    });
  }, [searchQuery, selectedFilter]);

  // Group filtered trips by status
  const upcomingTrips = filteredTrips.filter((t) => t.statusType === 'upcoming');
  const activeTrips = filteredTrips.filter((t) => t.statusType === 'active');
  const pastTrips = filteredTrips.filter((t) => t.statusType === 'completed');

  const totalFilteredCount = filteredTrips.length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow (Cyan / Deep Blue Glow) */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={400}>
          <Defs>
            <SvgLinearGradient id="tripListAmbientGrad" x1="0.75" y1="0" x2="0.95" y2="0.95">
              <Stop offset="0%" stopColor="#0369A1" stopOpacity="0.4" />
              <Stop offset="50%" stopColor="#1E1B4B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={400} fill="url(#tripListAmbientGrad)" />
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
        keyboardShouldPersistTaps="handled"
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

          {/* Title Row with Circular Neon Travel Badge */}
          <View style={styles.headerCenterRow}>
            <View style={styles.travelBadgeContainer}>
              <Ionicons name="airplane" size={22} color="#38BDF8" style={{ transform: [{ rotate: '-35deg' }] }} />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Trips</Text>
              <Text style={styles.headerSubtitle}>All your journeys</Text>
            </View>
          </View>

          {/* Add (+) Button */}
          <TouchableOpacity
            style={styles.headerSquareBtn}
            onPress={() => navigation.navigate('AddEditTrip')}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add trip"
          >
            <Ionicons name="add" size={24} color="#38BDF8" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* CARD: Your Journeys (3 Columns)                              */}
        {/* ============================================================ */}
        <View style={styles.journeysCard}>
          <Text style={styles.journeysCardTitle}>Your Journeys</Text>

          <View style={styles.journeysColumnsRow}>
            {/* Col 1: Upcoming */}
            <View style={styles.journeyCol}>
              <View style={[styles.colIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="calendar-outline" size={15} color="#38BDF8" />
              </View>
              <Text style={styles.journeyCount}>3</Text>
              <Text style={[styles.journeyLabel, { color: '#38BDF8' }]}>Upcoming</Text>
            </View>

            <View style={styles.colVerticalDivider} />

            {/* Col 2: Active */}
            <View style={styles.journeyCol}>
              <View style={[styles.colIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="briefcase-outline" size={15} color="#C084FC" />
              </View>
              <Text style={styles.journeyCount}>1</Text>
              <Text style={[styles.journeyLabel, { color: '#C084FC' }]}>Active</Text>
            </View>

            <View style={styles.colVerticalDivider} />

            {/* Col 3: Completed */}
            <View style={styles.journeyCol}>
              <View style={[styles.colIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                <Ionicons name="checkmark-circle-outline" size={15} color="#34D399" />
              </View>
              <Text style={styles.journeyCount}>8</Text>
              <Text style={[styles.journeyLabel, { color: '#34D399' }]}>Completed</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SEARCH BAR                                                   */}
        {/* ============================================================ */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={18} color="#64748B" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search trips..."
            placeholderTextColor="#64748B"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="close-circle" size={18} color="#64748B" />
            </TouchableOpacity>
          )}
        </View>

        {/* ============================================================ */}
        {/* FILTER CHIPS (Horizontally Scrollable)                       */}
        {/* ============================================================ */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContainer}
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = selectedFilter === tab.id;
            const isCancelled = tab.id === 'cancelled';

            return (
              <TouchableOpacity
                key={tab.id}
                style={[
                  styles.filterChip,
                  isSelected && styles.filterChipSelected,
                ]}
                onPress={() => setSelectedFilter(tab.id)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isSelected && styles.filterChipTextSelected,
                    isCancelled && !isSelected && styles.filterChipTextCancelled,
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ============================================================ */}
        {/* ALL TRIPS HEADER ROW                                         */}
        {/* ============================================================ */}
        <View style={styles.allTripsHeaderRow}>
          <Text style={styles.allTripsTitle}>All Trips</Text>
          <Text style={styles.allTripsCount}>
            {selectedFilter === 'all' && !searchQuery ? '8 trips' : `${totalFilteredCount} trip${totalFilteredCount === 1 ? '' : 's'}`}
          </Text>
        </View>

        {/* EMPTY STATE */}
        {totalFilteredCount === 0 && (
          <View style={styles.emptyStateCard}>
            <View style={styles.emptyIconBox}>
              <Ionicons name="airplane-outline" size={32} color="#38BDF8" />
            </View>
            <Text style={styles.emptyTitle}>No trips found</Text>
            <Text style={styles.emptySubtitle}>Trips matching your filters will appear here.</Text>
            <TouchableOpacity
              style={styles.emptyCreateBtn}
              onPress={() => navigation.navigate('AddEditTrip')}
              activeOpacity={0.7}
            >
              <Ionicons name="add" size={16} color="#38BDF8" style={{ marginRight: 6 }} />
              <Text style={styles.emptyCreateBtnText}>+ Create Trip</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* ============================================================ */}
        {/* SECTION: Upcoming Trips                                      */}
        {/* ============================================================ */}
        {upcomingTrips.length > 0 && (
          <View style={styles.sectionGroup}>
            <View style={styles.subSectionHeader}>
              <Ionicons name="time-outline" size={14} color="#CBD5E1" style={{ marginRight: 6 }} />
              <Text style={styles.subSectionTitle}>Upcoming</Text>
            </View>

            <View style={styles.tripsContinuousCard}>
              {upcomingTrips.map((trip, index) => {
                const isLast = index === upcomingTrips.length - 1;
                return (
                  <View key={trip.id}>
                    <TouchableOpacity
                      style={styles.tripRow}
                      onPress={() => navigation.navigate('TripDetails', { id: trip.id })}
                      activeOpacity={0.7}
                    >
                      {/* Left Thumbnail */}
                      <Image source={{ uri: trip.thumbnail }} style={styles.tripThumbnail} resizeMode="cover" />

                      {/* Center Info Column */}
                      <View style={styles.tripInfoCol}>
                        <Text style={styles.tripName} numberOfLines={1}>
                          {trip.title}
                        </Text>
                        <Text style={styles.tripDateMeta}>📅 {trip.dates}</Text>
                        <Text style={styles.tripDurationMeta}>🕒 {trip.durationText}</Text>
                      </View>

                      {/* Right Status Pill */}
                      {trip.statusLabel && (
                        <View
                          style={[
                            styles.statusPill,
                            {
                              backgroundColor: trip.statusBg,
                              borderColor: trip.statusBorder,
                            },
                          ]}
                        >
                          <View style={[styles.statusDot, { backgroundColor: trip.statusColor }]} />
                          <Text style={[styles.statusPillText, { color: trip.statusColor }]}>
                            {trip.statusLabel}
                          </Text>
                        </View>
                      )}

                      <Ionicons name="chevron-forward" size={18} color="#64748B" style={styles.tripChevron} />
                    </TouchableOpacity>
                    {!isLast && <View style={styles.tripDivider} />}
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* ============================================================ */}
        {/* SECTION: Active Trip                                         */}
        {/* ============================================================ */}
        {activeTrips.length > 0 && (
          <View style={styles.sectionGroup}>
            <View style={styles.subSectionHeader}>
              <Ionicons name="pulse-outline" size={15} color="#22D3EE" style={{ marginRight: 6 }} />
              <Text style={[styles.subSectionTitle, { color: '#22D3EE' }]}>Active</Text>
            </View>

            {activeTrips.map((trip) => (
              <TouchableOpacity
                key={trip.id}
                style={styles.activeTripCard}
                onPress={() => navigation.navigate('TripDetails', { id: trip.id })}
                activeOpacity={0.8}
              >
                <View style={styles.activeTripTopRow}>
                  {/* Left Thumbnail */}
                  <Image source={{ uri: trip.thumbnail }} style={styles.tripThumbnail} resizeMode="cover" />

                  {/* Center Info Column */}
                  <View style={styles.tripInfoCol}>
                    <Text style={styles.tripName} numberOfLines={1}>
                      {trip.title}
                    </Text>
                    <Text style={styles.tripDateMeta}>📅 {trip.dates}</Text>
                    <Text style={styles.tripDurationMeta}>🕒 {trip.durationText}</Text>
                  </View>

                  {/* Right Status Pill */}
                  <View
                    style={[
                      styles.statusPill,
                      {
                        backgroundColor: trip.statusBg,
                        borderColor: trip.statusBorder,
                      },
                    ]}
                  >
                    <View style={[styles.statusDot, { backgroundColor: trip.statusColor }]} />
                    <Text style={[styles.statusPillText, { color: trip.statusColor }]}>
                      {trip.statusLabel}
                    </Text>
                  </View>

                  <Ionicons name="chevron-forward" size={18} color="#64748B" style={styles.tripChevron} />
                </View>

                {/* Progress Bar at Bottom of Active Card */}
                <View style={styles.activeProgressRow}>
                  <View style={styles.activeProgressTrack}>
                    <View style={[styles.activeProgressFill, { width: `${trip.progressPercent || 66}%` }]} />
                  </View>
                  <Text style={styles.activeProgressPercent}>{trip.progressPercent || 66}%</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* ============================================================ */}
        {/* SECTION: Past Trips                                          */}
        {/* ============================================================ */}
        {pastTrips.length > 0 && (
          <View style={styles.sectionGroup}>
            <View style={styles.subSectionHeader}>
              <Ionicons name="checkmark-circle-outline" size={14} color="#CBD5E1" style={{ marginRight: 6 }} />
              <Text style={styles.subSectionTitle}>Past Trips</Text>
            </View>

            <View style={styles.tripsContinuousCard}>
              {pastTrips.map((trip, index) => {
                const isLast = index === pastTrips.length - 1;
                return (
                  <View key={trip.id}>
                    <TouchableOpacity
                      style={styles.tripRow}
                      onPress={() => navigation.navigate('TripDetails', { id: trip.id })}
                      activeOpacity={0.7}
                    >
                      {/* Left Thumbnail */}
                      <Image source={{ uri: trip.thumbnail }} style={styles.tripThumbnail} resizeMode="cover" />

                      {/* Center Info Column */}
                      <View style={styles.tripInfoCol}>
                        <Text style={styles.tripName} numberOfLines={1}>
                          {trip.title}
                        </Text>
                        <Text style={styles.tripDateMeta}>📅 {trip.dates}</Text>
                        <View style={styles.completedMetaRow}>
                          <Ionicons name="checkmark-circle-outline" size={13} color="#34D399" style={{ marginRight: 4 }} />
                          <Text style={styles.completedText}>Completed</Text>
                        </View>
                      </View>

                      <Ionicons name="chevron-forward" size={18} color="#64748B" style={styles.tripChevron} />
                    </TouchableOpacity>
                    {!isLast && <View style={styles.tripDivider} />}
                  </View>
                );
              })}
            </View>
          </View>
        )}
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
    fontSize: 12.5,
    color: '#9CA6B8',
    marginTop: 1,
  },

  /* Your Journeys Card */
  journeysCard: {
    borderRadius: 20,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 16,
    marginBottom: 14,
  },
  journeysCardTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 14,
  },
  journeysColumnsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  journeyCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colIconBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  journeyCount: {
    fontSize: 19,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.3,
    marginBottom: 2,
  },
  journeyLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  colVerticalDivider: {
    width: 1,
    height: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },

  /* Search Bar */
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 24,
    paddingHorizontal: 14,
    height: 46,
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#F5F7FF',
    fontSize: 14,
    paddingVertical: 0,
  },

  /* Filter Chips */
  filterScrollContainer: {
    paddingVertical: 4,
    gap: 8,
    marginBottom: 14,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(12, 18, 28, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  filterChipSelected: {
    borderColor: '#3B82F6',
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
  },
  filterChipText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#94A3B8',
  },
  filterChipTextSelected: {
    color: '#38BDF8',
    fontWeight: '600',
  },
  filterChipTextCancelled: {
    color: '#F87171',
  },

  /* All Trips Header */
  allTripsHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  allTripsTitle: {
    fontSize: 17.5,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  allTripsCount: {
    fontSize: 13,
    color: '#94A3B8',
  },

  /* Section Groups */
  sectionGroup: {
    marginBottom: 14,
  },
  subSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  subSectionTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#CBD5E1',
  },

  /* Continuous Trips Card */
  tripsContinuousCard: {
    borderRadius: 20,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  tripRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  tripThumbnail: {
    width: 68,
    height: 48,
    borderRadius: 10,
    marginRight: 12,
  },
  tripInfoCol: {
    flex: 1,
    justifyContent: 'center',
  },
  tripName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 2,
  },
  tripDateMeta: {
    fontSize: 11.5,
    color: '#94A3B8',
    marginBottom: 1,
  },
  tripDurationMeta: {
    fontSize: 11,
    color: '#94A3B8',
  },
  completedMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  completedText: {
    fontSize: 11.5,
    color: '#34D399',
    fontWeight: '500',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
  },
  statusDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginRight: 5,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '600',
  },
  tripChevron: {
    marginLeft: 2,
  },
  tripDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },

  /* Active Trip Card (Highlighted) */
  activeTripCard: {
    borderRadius: 20,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1.2,
    borderColor: '#22D3EE',
    padding: 12,
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  activeTripTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  activeProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  activeProgressTrack: {
    flex: 1,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
  },
  activeProgressFill: {
    height: '100%',
    backgroundColor: '#22D3EE',
    borderRadius: 2.5,
  },
  activeProgressPercent: {
    fontSize: 12,
    fontWeight: '600',
    color: '#22D3EE',
    width: 32,
    textAlign: 'right',
  },

  /* Empty State */
  emptyStateCard: {
    borderRadius: 20,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingVertical: 36,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  emptyIconBox: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 16,
  },
  emptyCreateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.35)',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  emptyCreateBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#38BDF8',
  },
});
