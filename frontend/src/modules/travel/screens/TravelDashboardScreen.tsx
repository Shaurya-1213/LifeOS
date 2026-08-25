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
  Circle,
  Path,
  G,
} from 'react-native-svg';

import { useTravelDashboard } from '../api/hooks';

// Sample Trip & Travel Data matching UI-19 reference
const UPCOMING_TRIPS = [
  {
    id: 'trip_1',
    destination: 'Goa',
    dates: 'Aug 30 – Sep 03',
    duration: '5 days',
    daysToGo: 5,
    statusColor: '#34D399',
    statusBg: 'rgba(52, 211, 153, 0.15)',
    statusBorder: 'rgba(52, 211, 153, 0.35)',
    thumbnail: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 'trip_2',
    destination: 'Manali',
    dates: 'Sep 18 – Sep 23',
    duration: '23 days',
    daysToGo: 23,
    statusColor: '#38BDF8',
    statusBg: 'rgba(56, 189, 248, 0.15)',
    statusBorder: 'rgba(56, 189, 248, 0.35)',
    thumbnail: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 'trip_3',
    destination: 'Jaipur',
    dates: 'Oct 10 – Oct 14',
    duration: '45 days',
    daysToGo: 45,
    statusColor: '#38BDF8',
    statusBg: 'rgba(56, 189, 248, 0.15)',
    statusBorder: 'rgba(56, 189, 248, 0.35)',
    thumbnail: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=300&auto=format&fit=crop&q=80',
  },
];

const RECENT_TRAVEL_ITEMS = [
  {
    id: 'rec_1',
    title: 'Goa Trip',
    subtitle: 'Trip completed',
    date: 'Aug 24',
    icon: 'leaf-outline',
    iconColor: '#34D399',
    iconBg: 'rgba(52, 211, 153, 0.15)',
  },
  {
    id: 'rec_2',
    title: 'Lucknow → Delhi',
    subtitle: 'Flight added',
    date: 'Aug 22',
    icon: 'airplane-outline',
    iconColor: '#38BDF8',
    iconBg: 'rgba(56, 189, 248, 0.15)',
  },
  {
    id: 'rec_3',
    title: 'Manali',
    subtitle: 'Added to bucket list',
    date: 'Aug 18',
    icon: 'bookmark-outline',
    iconColor: '#C084FC',
    iconBg: 'rgba(168, 85, 247, 0.15)',
  },
  {
    id: 'rec_4',
    title: 'The Oberoi Goa',
    subtitle: 'Reservation saved',
    date: 'Aug 15',
    icon: 'bed-outline',
    iconColor: '#F59E0B',
    iconBg: 'rgba(245, 158, 11, 0.15)',
  },
];

export function TravelDashboardScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  // Backend hook integration
  const { data: _dashboardData } = useTravelDashboard();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow (Cyan / Deep Blue Glow) */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={400}>
          <Defs>
            <SvgLinearGradient id="travelAmbientGrad" x1="0.75" y1="0" x2="0.95" y2="0.95">
              <Stop offset="0%" stopColor="#0369A1" stopOpacity="0.4" />
              <Stop offset="50%" stopColor="#1E1B4B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={400} fill="url(#travelAmbientGrad)" />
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
        {/* HEADER: Travel Neon Badge + Title + Add (+) Button           */}
        {/* ============================================================ */}
        <View style={styles.header}>
          <View style={styles.headerLeftRow}>
            {navigation.canGoBack() && (
              <TouchableOpacity
                style={styles.headerBackBtn}
                onPress={() => navigation.goBack()}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel="Go back"
              >
                <Ionicons name="chevron-back" size={22} color="#F5F7FF" />
              </TouchableOpacity>
            )}
            {/* Travel Neon Badge with Airplane Icon */}
            <View style={styles.travelBadgeContainer}>
              <Ionicons name="airplane" size={22} color="#38BDF8" style={{ transform: [{ rotate: '-35deg' }] }} />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Travel</Text>
              <Text style={styles.headerSubtitle}>Your journeys at a glance</Text>
            </View>
          </View>

          {/* Add (+) Button */}
          <TouchableOpacity
            style={styles.headerAddButton}
            onPress={() => navigation.navigate('AddEditTrip')}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add trip"
          >
            <Ionicons name="add" size={24} color="#38BDF8" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* HERO CARD: Next Adventure (Goa) with Countdown & Flight Line */}
        {/* ============================================================ */}
        <TouchableOpacity
          style={styles.heroCard}
          onPress={() => navigation.navigate('TripDetails', { id: 'trip_1' })}
          activeOpacity={0.88}
        >
          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80' }}
            style={styles.heroImageBg}
            imageStyle={styles.heroImageRadius}
          >
            {/* Dark gradient overlay for ultra-crisp readable text */}
            <View style={styles.heroOverlay}>
              <View style={styles.heroContentRow}>
                {/* Left Hero Details */}
                <View style={styles.heroLeftDetails}>
                  <Text style={styles.heroAdventureLabel}>Your next adventure</Text>
                  <Text style={styles.heroDestinationTitle}>Goa</Text>

                  <View style={styles.heroLocationRow}>
                    <Text style={styles.heroCountryText}>📍 India</Text>
                  </View>

                  <Text style={styles.heroDateText}>📅 Aug 30 – Sep 03</Text>

                  <View style={styles.heroStatusPill}>
                    <View style={styles.heroStatusDot} />
                    <Text style={styles.heroStatusText}>Upcoming</Text>
                  </View>
                </View>

                {/* Right Hero Countdown Circle */}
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
                  {/* Dashed flight trajectory */}
                  <Path
                    d="M 10 24 C 60 8, 120 4, 180 20 C 210 28, 230 26, 250 12"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    strokeOpacity="0.85"
                  />
                  {/* Airplane silhouette on path */}
                  <G transform="translate(130, 8) rotate(15)">
                    <Path
                      d="M0 -5 L2 -1 L7 0 L2 1 L1 4 L-1 4 L-0.5 1 L-5 0 L-1 -1 Z"
                      fill="#38BDF8"
                    />
                  </G>
                  {/* Destination Location Pin */}
                  <Circle cx="250" cy="12" r="4.5" fill="#22D3EE" />
                  <Circle cx="250" cy="12" r="2" fill="#020409" />
                </Svg>
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>

        {/* ============================================================ */}
        {/* CARD: Travel Statistics (4 Columns)                          */}
        {/* ============================================================ */}
        <View style={styles.statsCard}>
          {/* Col 1: Trips */}
          <View style={styles.statCol}>
            <View style={[styles.statIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="briefcase-outline" size={15} color="#38BDF8" />
            </View>
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Trips</Text>
          </View>

          <View style={styles.statDivider} />

          {/* Col 2: Places */}
          <View style={styles.statCol}>
            <View style={[styles.statIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="location-outline" size={15} color="#C084FC" />
            </View>
            <Text style={styles.statValue}>8</Text>
            <Text style={styles.statLabel}>Places</Text>
          </View>

          <View style={styles.statDivider} />

          {/* Col 3: Countries */}
          <View style={styles.statCol}>
            <View style={[styles.statIconBadge, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
              <Ionicons name="globe-outline" size={15} color="#22D3EE" />
            </View>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Countries</Text>
          </View>

          <View style={styles.statDivider} />

          {/* Col 4: Days Traveled */}
          <View style={styles.statCol}>
            <View style={[styles.statIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
              <Ionicons name="calendar-outline" size={15} color="#34D399" />
            </View>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statLabel}>Days traveled</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Upcoming Trips                                      */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>Upcoming Trips</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('TripList')}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.viewAllText}>View all  ›</Text>
          </TouchableOpacity>
        </View>

        {/* Upcoming Trips Glass Card */}
        <View style={styles.upcomingTripsCard}>
          {UPCOMING_TRIPS.map((trip, index) => {
            const isLast = index === UPCOMING_TRIPS.length - 1;
            return (
              <View key={trip.id}>
                <TouchableOpacity
                  style={styles.tripRow}
                  onPress={() => navigation.navigate('TripDetails', { id: trip.id })}
                  activeOpacity={0.7}
                >
                  {/* Thumbnail Image */}
                  <Image source={{ uri: trip.thumbnail }} style={styles.tripThumbnail} resizeMode="cover" />

                  {/* Trip Details */}
                  <View style={styles.tripInfoColumn}>
                    <Text style={styles.tripDestinationName} numberOfLines={1}>
                      {trip.destination}
                    </Text>
                    <Text style={styles.tripDatesText}>📅 {trip.dates}</Text>
                    <Text style={styles.tripDurationText}>🕒 {trip.duration}</Text>
                  </View>

                  {/* Status Tag */}
                  <View
                    style={[
                      styles.tripDaysBadge,
                      {
                        backgroundColor: trip.statusBg,
                        borderColor: trip.statusBorder,
                      },
                    ]}
                  >
                    <View style={[styles.tripDaysDot, { backgroundColor: trip.statusColor }]} />
                    <Text style={[styles.tripDaysText, { color: trip.statusColor }]}>
                      {trip.daysToGo} days to go
                    </Text>
                  </View>

                  <Ionicons name="chevron-forward" size={16} color="#64748B" style={styles.tripChevron} />
                </TouchableOpacity>

                {!isLast && <View style={styles.tripRowDivider} />}
              </View>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* SECTION: Your Travel Map                                     */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>Your Travel Map</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('VisitedPlaces')}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.viewAllText}>Explore map</Text>
          </TouchableOpacity>
        </View>

        {/* Travel Map Glass Card */}
        <TouchableOpacity
          style={styles.mapCard}
          onPress={() => navigation.navigate('VisitedPlaces')}
          activeOpacity={0.85}
        >
          <View style={styles.mapGraphicWrapper}>
            <Svg width="100%" height={160} viewBox="0 0 340 160">
              <Defs>
                <SvgLinearGradient id="mapBgGrad" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#0B132B" stopOpacity="0.8" />
                  <Stop offset="100%" stopColor="#060A16" stopOpacity="0.95" />
                </SvgLinearGradient>
              </Defs>
              <Rect width="100%" height="160" fill="url(#mapBgGrad)" rx="16" />

              {/* Dotted World Map Background Pattern */}
              {/* North America Dots */}
              <Circle cx="50" cy="45" r="1.5" fill="#1E3A8A" opacity="0.6" />
              <Circle cx="60" cy="40" r="1.5" fill="#1E3A8A" opacity="0.6" />
              <Circle cx="70" cy="50" r="1.5" fill="#1E3A8A" opacity="0.6" />
              <Circle cx="65" cy="65" r="1.5" fill="#1E3A8A" opacity="0.6" />

              {/* Europe & Asia Grid Dots */}
              <Circle cx="160" cy="40" r="1.5" fill="#1E3A8A" opacity="0.6" />
              <Circle cx="175" cy="45" r="1.5" fill="#1E3A8A" opacity="0.6" />
              <Circle cx="190" cy="42" r="1.5" fill="#1E3A8A" opacity="0.6" />
              <Circle cx="210" cy="48" r="1.5" fill="#1E3A8A" opacity="0.6" />
              <Circle cx="230" cy="55" r="1.5" fill="#1E3A8A" opacity="0.6" />
              <Circle cx="250" cy="60" r="1.5" fill="#1E3A8A" opacity="0.6" />
              <Circle cx="220" cy="75" r="1.5" fill="#1E3A8A" opacity="0.6" />

              {/* Africa & South America Grid Dots */}
              <Circle cx="165" cy="85" r="1.5" fill="#1E3A8A" opacity="0.6" />
              <Circle cx="175" cy="105" r="1.5" fill="#1E3A8A" opacity="0.6" />
              <Circle cx="90" cy="100" r="1.5" fill="#1E3A8A" opacity="0.6" />
              <Circle cx="100" cy="115" r="1.5" fill="#1E3A8A" opacity="0.6" />

              {/* Visited Cyan Glowing Nodes */}
              <Circle cx="70" cy="55" r="3.5" fill="#22D3EE" />
              <Circle cx="70" cy="55" r="7" stroke="#22D3EE" strokeWidth="1" strokeOpacity="0.4" />

              <Circle cx="165" cy="48" r="3" fill="#38BDF8" />
              <Circle cx="240" cy="100" r="3.5" fill="#22D3EE" />
              <Circle cx="245" cy="105" r="2.5" fill="#34D399" />

              {/* Flight Route from Europe to India/Goa */}
              <Path
                d="M 70 55 Q 140 20 215 72"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="1.6"
                strokeDasharray="4 3"
              />

              {/* Airplane on Map Route */}
              <G transform="translate(150, 42) rotate(30)">
                <Path d="M0 -4 L1.5 -1 L5 0 L1.5 1 L0.8 3 L-0.8 3 L-0.4 1 L-4 0 L-0.8 -1 Z" fill="#38BDF8" />
              </G>

              {/* Highlighted Goa Location Pin */}
              <Circle cx="215" cy="72" r="5" fill="#8B5CF6" />
              <Circle cx="215" cy="72" r="10" stroke="#C084FC" strokeWidth="1.2" strokeOpacity="0.6" />
            </Svg>

            {/* Goa Label on Map */}
            <View style={styles.mapGoaBadge}>
              <Ionicons name="location" size={13} color="#C084FC" />
              <Text style={styles.mapGoaText}>Goa</Text>
            </View>

            {/* Bottom-left statistics on Map */}
            <View style={styles.mapStatsRow}>
              <View style={styles.mapStatItem}>
                <Text style={styles.mapStatNumber}>8</Text>
                <Text style={styles.mapStatLabel}>Places Visited</Text>
              </View>

              <View style={styles.mapStatDivider} />

              <View style={styles.mapStatItem}>
                <Text style={styles.mapStatNumber}>3</Text>
                <Text style={styles.mapStatLabel}>Countries</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* ============================================================ */}
        {/* SECTION: Recent Travel + Next Trip (Side-by-Side)            */}
        {/* ============================================================ */}
        <View style={styles.recentAndNextRow}>
          {/* Left Block: Recent Travel */}
          <View style={styles.recentTravelBlock}>
            <Text style={styles.recentTravelTitle}>Recent Travel</Text>
            <View style={styles.recentTravelCard}>
              {RECENT_TRAVEL_ITEMS.map((item, index) => {
                const isLast = index === RECENT_TRAVEL_ITEMS.length - 1;
                return (
                  <View key={item.id}>
                    <TouchableOpacity style={styles.recentItemRow} activeOpacity={0.7}>
                      <View style={[styles.recentIconBox, { backgroundColor: item.iconBg }]}>
                        <Ionicons name={item.icon as any} size={13} color={item.iconColor} />
                      </View>
                      <View style={styles.recentInfoWrapper}>
                        <Text style={styles.recentItemTitle} numberOfLines={1}>
                          {item.title}
                        </Text>
                        <Text style={styles.recentItemSubtitle} numberOfLines={1}>
                          {item.subtitle}
                        </Text>
                      </View>
                      <Text style={styles.recentItemDate}>{item.date} ›</Text>
                    </TouchableOpacity>
                    {!isLast && <View style={styles.recentItemDivider} />}
                  </View>
                );
              })}
            </View>
          </View>

          {/* Right Block: Next Trip Countdown Card */}
          <View style={styles.nextTripBlock}>
            <View style={styles.nextTripCard}>
              <View style={styles.nextTripTopArea}>
                <Text style={styles.nextTripSmallLabel}>Next trip</Text>
                <Text style={styles.nextTripCityName}>Goa</Text>
              </View>

              {/* Circular Neon Countdown */}
              <View style={styles.nextTripCircleContainer}>
                <View style={styles.nextTripNeonRing}>
                  <Text style={styles.nextTripCircleNumber}>5</Text>
                  <Text style={styles.nextTripCircleLabel}>Days</Text>
                </View>
              </View>

              <Text style={styles.nextTripDateBadge}>📅 Aug 30</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Quick Actions                                       */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.quickActionsTitle}>Quick Actions</Text>

          <View style={styles.quickActionsGrid}>
            {/* Action 1: + New Trip */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('AddEditTrip')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="airplane-outline" size={17} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionText}>+ New Trip</Text>
            </TouchableOpacity>

            {/* Action 2: Bucket List */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('BucketList')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="star-outline" size={17} color="#C084FC" />
              </View>
              <Text style={styles.quickActionText}>Bucket List</Text>
            </TouchableOpacity>

            {/* Action 3: Places */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('VisitedPlaces')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="location-outline" size={17} color="#22D3EE" />
              </View>
              <Text style={styles.quickActionText}>Places</Text>
            </TouchableOpacity>

            {/* Action 4: Itinerary */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('ItineraryPlanner', { tripId: 'trip_1' })}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <Ionicons name="calendar-outline" size={17} color="#F59E0B" />
              </View>
              <Text style={styles.quickActionText}>Itinerary</Text>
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
  headerLeftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerBackBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(18, 24, 38, 0.75)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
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
  headerAddButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(18, 24, 38, 0.75)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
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
  heroContentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroLeftDetails: {
    flex: 1,
  },
  heroAdventureLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#CBD5E1',
    marginBottom: 2,
  },
  heroDestinationTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.5,
    marginBottom: 2,
  },
  heroLocationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  heroCountryText: {
    fontSize: 12.5,
    color: '#E2E8F0',
    fontWeight: '500',
  },
  heroDateText: {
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
  heroCountdownContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  countdownRing: {
    width: 68,
    height: 68,
    borderRadius: 34,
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
    fontSize: 20,
    fontWeight: '700',
    color: '#F5F7FF',
    lineHeight: 22,
  },
  countdownDays: {
    fontSize: 10,
    fontWeight: '500',
    color: '#E2E8F0',
  },
  countdownToGo: {
    fontSize: 8.5,
    color: '#94A3B8',
  },
  flightPathContainer: {
    marginTop: 6,
    marginBottom: -4,
  },

  /* Statistics Card (4 Columns) */
  statsCard: {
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
  statCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statIconBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16.5,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  statLabel: {
    fontSize: 10.5,
    color: '#9CA6B8',
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 38,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },

  /* Section Header */
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionHeaderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  viewAllText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#38BDF8',
  },

  /* Upcoming Trips */
  upcomingTripsCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 14,
  },
  tripRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
  },
  tripThumbnail: {
    width: 52,
    height: 38,
    borderRadius: 8,
    marginRight: 8,
  },
  tripInfoColumn: {
    flex: 1,
    justifyContent: 'center',
    marginRight: 4,
  },
  tripDestinationName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  tripDatesText: {
    fontSize: 11,
    color: '#9CA6B8',
  },
  tripDurationText: {
    fontSize: 10.5,
    color: '#94A3B8',
  },
  tripDaysBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 6,
    paddingVertical: 3,
    marginRight: 4,
  },
  tripDaysDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginRight: 4,
  },
  tripDaysText: {
    fontSize: 10.5,
    fontWeight: '600',
  },
  tripChevron: {
    marginLeft: 1,
  },
  tripRowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },

  /* Travel Map Card */
  mapCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    overflow: 'hidden',
    marginBottom: 14,
  },
  mapGraphicWrapper: {
    position: 'relative',
    height: 160,
  },
  mapGoaBadge: {
    position: 'absolute',
    right: '28%',
    top: '34%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    borderWidth: 1,
    borderColor: '#C084FC',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  mapGoaText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginLeft: 2,
  },
  mapStatsRow: {
    position: 'absolute',
    left: 12,
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  mapStatItem: {
    alignItems: 'flex-start',
  },
  mapStatNumber: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  mapStatLabel: {
    fontSize: 10,
    color: '#9CA6B8',
  },
  mapStatDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    marginHorizontal: 10,
  },

  /* Recent Travel + Next Trip Side-by-Side */
  recentAndNextRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
    alignItems: 'stretch',
  },
  recentTravelBlock: {
    flex: 1.35,
  },
  recentTravelTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 8,
  },
  recentTravelCard: {
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    flex: 1,
    justifyContent: 'space-between',
  },
  recentItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
  },
  recentIconBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  recentInfoWrapper: {
    flex: 1,
  },
  recentItemTitle: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  recentItemSubtitle: {
    fontSize: 9.5,
    color: '#94A3B8',
  },
  recentItemDate: {
    fontSize: 10,
    color: '#94A3B8',
    marginLeft: 2,
  },
  recentItemDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  nextTripBlock: {
    flex: 0.95,
  },
  nextTripCard: {
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
    marginTop: 26,
  },
  nextTripTopArea: {
    alignSelf: 'stretch',
  },
  nextTripSmallLabel: {
    fontSize: 10.5,
    color: '#94A3B8',
  },
  nextTripCityName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 2,
  },
  nextTripCircleContainer: {
    marginVertical: 2,
  },
  nextTripNeonRing: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: '#38BDF8',
    backgroundColor: 'rgba(8, 20, 40, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.55,
    shadowRadius: 6,
    elevation: 4,
  },
  nextTripCircleNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  nextTripCircleLabel: {
    fontSize: 9,
    color: '#94A3B8',
  },
  nextTripDateBadge: {
    fontSize: 11,
    fontWeight: '600',
    color: '#38BDF8',
    marginTop: 2,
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
    backgroundColor: 'rgba(10, 16, 26, 0.82)',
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
    fontSize: 10,
    fontWeight: '500',
    color: '#E2E8F0',
    textAlign: 'center',
  },
});
