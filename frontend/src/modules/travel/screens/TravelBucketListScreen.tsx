import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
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
  Polygon,
} from 'react-native-svg';

import { useBucketPlaces } from '../api/hooks';

// Top Destinations Data matching UI-25 reference
const TOP_DESTINATIONS = [
  {
    id: 'top_manali',
    name: 'Manali',
    locationText: 'Manali, India',
    subtitle: 'Mountain escape',
    priority: 'Top Priority',
    priorityColor: '#C084FC',
    priorityBg: 'rgba(168, 85, 247, 0.18)',
    priorityBorder: 'rgba(168, 85, 247, 0.35)',
    addedDate: 'Added Aug 18',
    iconBg: 'rgba(168, 85, 247, 0.15)',
    iconColor: '#C084FC',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 'top_jaipur',
    name: 'Jaipur',
    locationText: 'Jaipur, India',
    subtitle: 'Heritage & culture',
    priority: 'High Priority',
    priorityColor: '#F59E0B',
    priorityBg: 'rgba(245, 158, 11, 0.18)',
    priorityBorder: 'rgba(245, 158, 11, 0.35)',
    addedDate: 'Added Aug 15',
    iconBg: 'rgba(245, 158, 11, 0.15)',
    iconColor: '#F59E0B',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=300&auto=format&fit=crop&q=80',
  },
  {
    id: 'top_dubai',
    name: 'Dubai',
    locationText: 'Dubai, UAE',
    subtitle: 'City & experiences',
    priority: 'Medium Priority',
    priorityColor: '#38BDF8',
    priorityBg: 'rgba(56, 189, 248, 0.18)',
    priorityBorder: 'rgba(56, 189, 248, 0.35)',
    addedDate: 'Added Aug 10',
    iconBg: 'rgba(56, 189, 248, 0.15)',
    iconColor: '#38BDF8',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=300&auto=format&fit=crop&q=80',
  },
];

// All Destinations Grid Data matching UI-25 reference
const ALL_DESTINATIONS = [
  {
    id: 'dest_goa',
    name: 'Goa',
    country: 'Goa, India',
    statusLabel: 'Visited',
    statusDotColor: '#34D399',
    dateLabel: 'Aug 12 – Aug 16',
    isFavorite: false,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'dest_maldives',
    name: 'Maldives',
    country: 'Maldives',
    statusLabel: 'Top Priority',
    statusDotColor: '#C084FC',
    dateLabel: 'Added Aug 08',
    isFavorite: false,
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'dest_paris',
    name: 'Paris',
    country: 'France',
    statusLabel: 'Medium Priority',
    statusDotColor: '#38BDF8',
    dateLabel: 'Added Aug 05',
    isFavorite: false,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'dest_bali',
    name: 'Bali',
    country: 'Indonesia',
    statusLabel: 'High Priority',
    statusDotColor: '#F59E0B',
    dateLabel: 'Added Aug 02',
    isFavorite: false,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&auto=format&fit=crop&q=80',
  },
];

const FILTER_TABS = ['All', 'Favorites', 'Top Priority', 'By Country', 'Recently Added'];

export function TravelBucketListScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  const { data: _bucketBackend } = useBucketPlaces();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filtered Top Destinations
  const filteredTopDestinations = useMemo(() => {
    return TOP_DESTINATIONS.filter((item) => {
      const matchesSearch =
        searchQuery.trim() === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.locationText.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;
      if (activeFilter === 'Top Priority') return item.priority === 'Top Priority';
      return true;
    });
  }, [searchQuery, activeFilter]);

  // Filtered All Destinations Grid
  const filteredAllDestinations = useMemo(() => {
    return ALL_DESTINATIONS.filter((item) => {
      const matchesSearch =
        searchQuery.trim() === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.country.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;
      if (activeFilter === 'Favorites') return favoriteIds.includes(item.id);
      if (activeFilter === 'Top Priority') return item.statusLabel.includes('Top Priority');
      return true;
    });
  }, [searchQuery, activeFilter, favoriteIds]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow (Cyan / Deep Blue Glow) */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={420}>
          <Defs>
            <SvgLinearGradient id="bucketAmbientGrad" x1="0.75" y1="0" x2="0.95" y2="0.95">
              <Stop offset="0%" stopColor="#0369A1" stopOpacity="0.4" />
              <Stop offset="50%" stopColor="#1E1B4B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={420} fill="url(#bucketAmbientGrad)" />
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
        {/* HEADER: Back Button + Neon Airplane Badge + Title + (+) Button*/}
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
            <View style={styles.travelBadgeContainer}>
              <Ionicons name="airplane" size={22} color="#38BDF8" style={{ transform: [{ rotate: '-35deg' }] }} />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Bucket List</Text>
              <Text style={styles.headerSubtitle}>Dream destinations worth remembering</Text>
            </View>
          </View>

          {/* Add (+) Button */}
          <TouchableOpacity
            style={styles.headerSquareBtn}
            onPress={() => navigation.navigate('AddEditTrip')}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add destination"
          >
            <Ionicons name="add" size={24} color="#38BDF8" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* HERO CARD: Dream Destinations with Glowing Neon Star Graphic */}
        {/* ============================================================ */}
        <View style={styles.heroCard}>
          <View style={styles.heroOverlay}>
            <View style={styles.heroContentRow}>
              {/* Left Details */}
              <View style={styles.heroLeftDetails}>
                <Text style={styles.heroMainTitle}>Dream destinations</Text>
                <Text style={styles.heroSubDescription}>
                  Keep the places you want{'\n'}to visit close.
                </Text>

                {/* Bottom Stats */}
                <View style={styles.heroStatsRow}>
                  <View style={styles.heroStatItem}>
                    <Ionicons name="location-outline" size={15} color="#38BDF8" style={{ marginRight: 4 }} />
                    <Text style={styles.heroStatValue}>12 </Text>
                    <Text style={styles.heroStatLabel}>destinations</Text>
                  </View>

                  <View style={styles.heroStatDivider} />

                  <View style={styles.heroStatItem}>
                    <Ionicons name="globe-outline" size={15} color="#22D3EE" style={{ marginRight: 4 }} />
                    <Text style={styles.heroStatValue}>5 </Text>
                    <Text style={styles.heroStatLabel}>countries</Text>
                  </View>
                </View>
              </View>

              {/* Right Side: Futuristic Glowing Neon Outlined Star Illustration */}
              <View style={styles.heroStarGraphicWrapper} pointerEvents="none">
                <Svg width={130} height={120} viewBox="0 0 130 120">
                  <Defs>
                    <SvgLinearGradient id="starGlowRing" x1="0" y1="0" x2="1" y2="1">
                      <Stop offset="0%" stopColor="#A855F7" stopOpacity="0.9" />
                      <Stop offset="60%" stopColor="#6366F1" stopOpacity="0.7" />
                      <Stop offset="100%" stopColor="#38BDF8" stopOpacity="0.9" />
                    </SvgLinearGradient>
                  </Defs>

                  {/* Outer Glowing Neon Ring */}
                  <Circle cx="80" cy="55" r="46" stroke="url(#starGlowRing)" strokeWidth="2" fill="none" opacity="0.85" />
                  <Circle cx="80" cy="55" r="46" stroke="#A855F7" strokeWidth="6" fill="none" opacity="0.15" />

                  {/* Curved dotted flight path */}
                  <Path
                    d="M 10 90 Q 40 40 60 25"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                    opacity="0.7"
                  />

                  {/* Tiny flying airplane silhouette */}
                  <G transform="translate(56, 20) rotate(-25)">
                    <Path d="M0 -4 L1.5 -1 L5 0 L1.5 1 L0.8 3 L-0.8 3 L-0.4 1 L-4 0 L-0.8 -1 Z" fill="#38BDF8" />
                  </G>

                  {/* Tiny sparkle stars */}
                  <Circle cx="20" cy="45" r="1.5" fill="#F5F7FF" opacity="0.7" />
                  <Circle cx="40" cy="75" r="1.2" fill="#38BDF8" opacity="0.6" />
                  <Circle cx="120" cy="30" r="1.2" fill="#C084FC" opacity="0.6" />

                  {/* Glowing 5-Point Star Inside Ring */}
                  <G transform="translate(80, 55)">
                    {/* Star Glow Halo */}
                    <Polygon
                      points="0,-28 8,-8 30,-7 13,8 19,29 0,16 -19,29 -13,8 -30,-7 -8,-8"
                      stroke="#C084FC"
                      strokeWidth="5"
                      fill="none"
                      opacity="0.3"
                    />
                    {/* Main Star Outline */}
                    <Polygon
                      points="0,-26 7,-7 28,-6 12,7 17,27 0,15 -17,27 -12,7 -28,-6 -7,-7"
                      stroke="#C084FC"
                      strokeWidth="2.5"
                      fill="rgba(168, 85, 247, 0.12)"
                    />
                  </G>
                </Svg>
              </View>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* BUCKET LIST OVERVIEW (4 Columns)                             */}
        {/* ============================================================ */}
        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionHeaderTitle}>Bucket List Overview</Text>
        </View>

        <View style={styles.overviewCard}>
          {/* Col 1: Destinations */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="location-outline" size={15} color="#38BDF8" />
            </View>
            <Text style={styles.overviewNumber}>12</Text>
            <Text style={styles.overviewLabel}>Destinations</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Col 2: Countries */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
              <Ionicons name="globe-outline" size={15} color="#22D3EE" />
            </View>
            <Text style={styles.overviewNumber}>5</Text>
            <Text style={styles.overviewLabel}>Countries</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Col 3: Favorites */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="heart-outline" size={15} color="#C084FC" />
            </View>
            <Text style={styles.overviewNumber}>7</Text>
            <Text style={styles.overviewLabel}>Favorites</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Col 4: Planned */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
              <Ionicons name="calendar-outline" size={15} color="#34D399" />
            </View>
            <Text style={styles.overviewNumber}>3</Text>
            <Text style={styles.overviewLabel}>Planned</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SEARCH BAR                                                   */}
        {/* ============================================================ */}
        <View style={styles.searchBarContainer}>
          <Ionicons name="search-outline" size={18} color="#94A3B8" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search bucket list..."
            placeholderTextColor="#64748B"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              style={styles.clearSearchBtn}
              onPress={() => setSearchQuery('')}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="close" size={14} color="#CBD5E1" />
            </TouchableOpacity>
          )}
        </View>

        {/* ============================================================ */}
        {/* FILTER CHIPS (Horizontal Scroll)                             */}
        {/* ============================================================ */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScrollView}
          contentContainerStyle={styles.filterContainer}
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.filterChip, isSelected && styles.filterChipSelected]}
                onPress={() => setActiveFilter(tab)}
                activeOpacity={0.7}
              >
                <Text style={[styles.filterChipText, isSelected && styles.filterChipTextSelected]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ============================================================ */}
        {/* SECTION: Top Destinations                                    */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>Top Destinations</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('TripList')}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.viewAllText}>View all  ›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.topDestinationsCard}>
          {filteredTopDestinations.map((dest, index) => {
            const isLast = index === filteredTopDestinations.length - 1;
            return (
              <View key={dest.id}>
                <TouchableOpacity
                  style={styles.topDestRow}
                  onPress={() => navigation.navigate('PlaceDetails', { id: dest.id })}
                  activeOpacity={0.7}
                >
                  {/* Thumbnail Image */}
                  <Image source={{ uri: dest.image }} style={styles.destThumbnail} resizeMode="cover" />

                  {/* Icon Badge */}
                  <View style={[styles.destIconBox, { backgroundColor: dest.iconBg }]}>
                    <Ionicons name="location" size={14} color={dest.iconColor} />
                  </View>

                  {/* Destination Information */}
                  <View style={styles.destInfoCol}>
                    <Text style={styles.destNameText} numberOfLines={1}>
                      {dest.name}
                    </Text>
                    <Text style={styles.destLocationText} numberOfLines={1}>
                      {dest.locationText}
                    </Text>
                    <Text style={styles.destSubtitleText} numberOfLines={1}>
                      {dest.subtitle}
                    </Text>
                  </View>

                  {/* Priority Tag & Added Date */}
                  <View style={styles.destRightCol}>
                    <View
                      style={[
                        styles.priorityPill,
                        {
                          backgroundColor: dest.priorityBg,
                          borderColor: dest.priorityBorder,
                        },
                      ]}
                    >
                      <Text style={[styles.priorityPillText, { color: dest.priorityColor }]}>
                        {dest.priority}
                      </Text>
                    </View>
                    <Text style={styles.addedDateText}>{dest.addedDate}</Text>
                  </View>

                  <Ionicons name="chevron-forward" size={16} color="#64748B" style={styles.destChevron} />
                </TouchableOpacity>

                {!isLast && <View style={styles.destRowDivider} />}
              </View>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* SECTION: All Destinations (2-Column Grid)                    */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>All Destinations</Text>
          <Text style={styles.destCountHeader}>12 places</Text>
        </View>

        <View style={styles.destinationsGrid}>
          {filteredAllDestinations.map((item) => {
            const isFav = favoriteIds.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.gridCard}
                onPress={() => navigation.navigate('PlaceDetails', { id: item.id })}
                activeOpacity={0.85}
              >
                <ImageBackground
                  source={{ uri: item.image }}
                  style={styles.gridImageBg}
                  imageStyle={styles.gridImageRadius}
                >
                  {/* Top Heart Button */}
                  <TouchableOpacity
                    style={styles.gridHeartBtn}
                    onPress={() => toggleFavorite(item.id)}
                    hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                  >
                    <Ionicons
                      name={isFav ? 'heart' : 'heart-outline'}
                      size={14}
                      color={isFav ? '#F43F5E' : '#F5F7FF'}
                    />
                  </TouchableOpacity>

                  {/* Bottom Dark Gradient Info */}
                  <View style={styles.gridBottomOverlay}>
                    <Text style={styles.gridCardTitle} numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text style={styles.gridCardCountry} numberOfLines={1}>
                      {item.country}
                    </Text>

                    <View style={styles.gridStatusRow}>
                      <View style={[styles.gridStatusDot, { backgroundColor: item.statusDotColor }]} />
                      <Text style={[styles.gridStatusLabel, { color: item.statusDotColor }]}>
                        {item.statusLabel}
                      </Text>
                    </View>

                    <Text style={styles.gridDateText}>{item.dateLabel}</Text>
                  </View>
                </ImageBackground>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* SECTION: Quick Actions                                       */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionHeaderTitle}>Quick Actions</Text>

          <View style={styles.quickActionsGrid}>
            {/* Action 1: + Add Destination */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('AddEditTrip')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="location-outline" size={16} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionText}>+ Add Destination</Text>
            </TouchableOpacity>

            {/* Action 2: Favorites */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => setActiveFilter('Favorites')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="heart-outline" size={16} color="#C084FC" />
              </View>
              <Text style={styles.quickActionText}>Favorites</Text>
            </TouchableOpacity>

            {/* Action 3: Explore Map */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('VisitedPlaces')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="globe-outline" size={16} color="#22D3EE" />
              </View>
              <Text style={styles.quickActionText}>Explore Map</Text>
            </TouchableOpacity>

            {/* Action 4: Priority Places */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => setActiveFilter('Top Priority')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <Ionicons name="bookmark-outline" size={16} color="#F59E0B" />
              </View>
              <Text style={styles.quickActionText}>Priority Places</Text>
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
  heroOverlay: {
    padding: 16,
    backgroundColor: 'rgba(4, 10, 26, 0.85)',
  },
  heroContentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroLeftDetails: {
    flex: 1,
  },
  heroMainTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.4,
    marginBottom: 2,
  },
  heroSubDescription: {
    fontSize: 12,
    color: '#CBD5E1',
    lineHeight: 16,
    marginBottom: 12,
  },
  heroStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroStatValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  heroStatLabel: {
    fontSize: 11.5,
    color: '#9CA6B8',
  },
  heroStatDivider: {
    width: 1,
    height: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    marginHorizontal: 8,
  },
  heroStarGraphicWrapper: {
    width: 120,
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -6,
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

  /* Search Bar */
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#F5F7FF',
    fontSize: 13.5,
    paddingVertical: 0,
  },
  clearSearchBtn: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* Filter Chips */
  filterScrollView: {
    marginBottom: 14,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  filterChip: {
    borderRadius: 12,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterChipSelected: {
    borderColor: '#38BDF8',
    backgroundColor: 'rgba(8, 28, 54, 0.85)',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 6,
    elevation: 3,
  },
  filterChipText: {
    fontSize: 12,
    color: '#CBD5E1',
    fontWeight: '500',
  },
  filterChipTextSelected: {
    color: '#38BDF8',
    fontWeight: '600',
  },

  /* Top Destinations */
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
  topDestinationsCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 14,
  },
  topDestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
  },
  destThumbnail: {
    width: 52,
    height: 38,
    borderRadius: 8,
    marginRight: 8,
  },
  destIconBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  destInfoCol: {
    flex: 1,
    justifyContent: 'center',
    marginRight: 4,
  },
  destNameText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  destLocationText: {
    fontSize: 11,
    color: '#9CA6B8',
    marginBottom: 1,
  },
  destSubtitleText: {
    fontSize: 10.5,
    color: '#94A3B8',
  },
  destRightCol: {
    alignItems: 'flex-end',
    marginRight: 4,
  },
  priorityPill: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginBottom: 2,
  },
  priorityPillText: {
    fontSize: 9.5,
    fontWeight: '600',
  },
  addedDateText: {
    fontSize: 9,
    color: '#94A3B8',
  },
  destChevron: {
    marginLeft: 2,
  },
  destRowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },

  /* All Destinations Grid (2 Columns) */
  destCountHeader: {
    fontSize: 12,
    color: '#94A3B8',
  },
  destinationsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  gridCard: {
    width: '48.5%',
    height: 125,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
  },
  gridImageBg: {
    width: '100%',
    height: '100%',
    justifyContent: 'space-between',
  },
  gridImageRadius: {
    borderRadius: 14,
  },
  gridHeartBtn: {
    alignSelf: 'flex-end',
    padding: 5,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    borderRadius: 10,
    margin: 6,
  },
  gridBottomOverlay: {
    padding: 6,
    backgroundColor: 'rgba(2, 6, 23, 0.75)',
  },
  gridCardTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#F5F7FF',
    lineHeight: 15,
  },
  gridCardCountry: {
    fontSize: 10,
    color: '#CBD5E1',
    marginBottom: 3,
  },
  gridStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 1,
  },
  gridStatusDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginRight: 4,
  },
  gridStatusLabel: {
    fontSize: 9.5,
    fontWeight: '600',
  },
  gridDateText: {
    fontSize: 8.5,
    color: '#94A3B8',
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
});
