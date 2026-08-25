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
} from 'react-native-svg';

import { useVisitedPlaces } from '../api/hooks';

// Sample Places Data matching UI-23 reference
const ALL_PLACES = [
  {
    id: 'p_goa',
    name: 'Goa',
    city: 'Goa',
    country: 'India',
    locationText: 'Goa, India',
    status: 'Visited',
    statusDotColor: '#34D399',
    dateRange: 'Aug 12 – Aug 16',
    category: 'Beach • Relaxation • Favorite',
    subtitle: 'Beach destination',
    isFavorite: true,
    badgeBg: 'rgba(56, 189, 248, 0.15)',
    badgeColor: '#38BDF8',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'p_manali',
    name: 'Manali',
    city: 'Manali',
    country: 'India',
    locationText: 'Manali, India',
    status: 'Wishlist',
    statusDotColor: '#C084FC',
    dateRange: 'Sep 18 – Sep 23',
    category: 'Mountain • Adventure',
    subtitle: 'Mountain escape',
    isFavorite: true,
    badgeBg: 'rgba(168, 85, 247, 0.15)',
    badgeColor: '#C084FC',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'p_jaipur',
    name: 'Jaipur',
    city: 'Jaipur',
    country: 'India',
    locationText: 'Jaipur, India',
    status: 'Wishlist',
    statusDotColor: '#C084FC',
    dateRange: 'Oct 10 – Oct 14',
    category: 'Heritage • Culture',
    subtitle: 'Heritage & culture',
    isFavorite: true,
    badgeBg: 'rgba(245, 158, 11, 0.15)',
    badgeColor: '#F59E0B',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'p_lucknow',
    name: 'Lucknow',
    city: 'Lucknow',
    country: 'India',
    locationText: 'Lucknow, India',
    status: 'Visited',
    statusDotColor: '#34D399',
    dateRange: 'Aug 02 – Aug 04',
    category: 'Heritage • Food',
    subtitle: 'City of Nawabs',
    isFavorite: false,
    badgeBg: 'rgba(56, 189, 248, 0.15)',
    badgeColor: '#38BDF8',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=400&auto=format&fit=crop&q=80',
  },
];

const RECENTLY_ADDED = [
  {
    id: 'rec_1',
    title: 'Goa',
    subtitle: 'Added to places',
    date: 'Aug 24',
    icon: 'location-outline',
    iconColor: '#22D3EE',
    iconBg: 'rgba(34, 211, 238, 0.15)',
  },
  {
    id: 'rec_2',
    title: 'Manali',
    subtitle: 'Added to bucket list',
    date: 'Aug 18',
    icon: 'bookmark-outline',
    iconColor: '#C084FC',
    iconBg: 'rgba(168, 85, 247, 0.15)',
  },
  {
    id: 'rec_3',
    title: 'The Oberoi Goa',
    subtitle: 'Saved from trip',
    date: 'Aug 15',
    icon: 'bed-outline',
    iconColor: '#F59E0B',
    iconBg: 'rgba(245, 158, 11, 0.15)',
  },
];

const FILTER_TABS = ['All', 'Favorites', 'Visited', 'Wishlist', 'Nearby'];

export function PlacesScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  const { data: _placesBackend } = useVisitedPlaces();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [favoriteIds, setFavoriteIds] = useState<string[]>(['p_goa', 'p_manali', 'p_jaipur']);

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filtered places calculation
  const filteredPlaces = useMemo(() => {
    return ALL_PLACES.filter((place) => {
      // Filter by search query
      const matchesSearch =
        searchQuery.trim() === '' ||
        place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        place.locationText.toLowerCase().includes(searchQuery.toLowerCase()) ||
        place.category.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      // Filter by tab
      if (activeFilter === 'All') return true;
      if (activeFilter === 'Favorites') return favoriteIds.includes(place.id);
      if (activeFilter === 'Visited') return place.status === 'Visited';
      if (activeFilter === 'Wishlist') return place.status === 'Wishlist';
      if (activeFilter === 'Nearby') return true;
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
            <SvgLinearGradient id="placesAmbientGrad" x1="0.75" y1="0" x2="0.95" y2="0.95">
              <Stop offset="0%" stopColor="#0369A1" stopOpacity="0.4" />
              <Stop offset="50%" stopColor="#1E1B4B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={420} fill="url(#placesAmbientGrad)" />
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
        {/* HEADER: Back Button + Location Badge + Title/Subtitle + (+)  */}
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

          {/* Center Title with Neon Location Badge */}
          <View style={styles.headerCenterRow}>
            <View style={styles.travelBadgeContainer}>
              <Ionicons name="location" size={22} color="#38BDF8" />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Places</Text>
              <Text style={styles.headerSubtitle}>Discover and remember the{'\n'}places that matter</Text>
            </View>
          </View>

          {/* Add (+) Button */}
          <TouchableOpacity
            style={styles.headerSquareBtn}
            onPress={() => navigation.navigate('AddEditTrip')}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add place"
          >
            <Ionicons name="add" size={24} color="#38BDF8" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* FEATURED PLACE HERO (Goa)                                    */}
        {/* ============================================================ */}
        <TouchableOpacity
          style={styles.heroCard}
          onPress={() => navigation.navigate('PlaceDetails', { id: 'p_goa' })}
          activeOpacity={0.88}
        >
          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80' }}
            style={styles.heroImageBg}
            imageStyle={styles.heroImageRadius}
          >
            <View style={styles.heroOverlay}>
              <View style={styles.heroContentRow}>
                {/* Left Hero Details */}
                <View style={styles.heroLeftDetails}>
                  <Text style={styles.heroFavoriteLabel}>Your Favorite Place</Text>
                  <Text style={styles.heroDestinationTitle}>Goa</Text>

                  <View style={styles.heroLocationRow}>
                    <Text style={styles.heroCountryText}>📍 India</Text>
                  </View>

                  <Text style={styles.heroCategoryText}>Beach • Relaxation • Favorite</Text>

                  <View style={styles.heroStatusPill}>
                    <View style={styles.heroStatusDot} />
                    <Text style={styles.heroStatusText}>Visited</Text>
                  </View>

                  <Text style={styles.heroDateFooter}>📅  Visited Aug 12 – Aug 16</Text>
                </View>

                {/* Right Glowing Neon Location Marker */}
                <View style={styles.heroMarkerContainer}>
                  <View style={styles.heroMarkerCircle}>
                    <Ionicons name="location" size={24} color="#38BDF8" />
                  </View>
                </View>
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>

        {/* ============================================================ */}
        {/* PLACES OVERVIEW (4 Equal Columns)                            */}
        {/* ============================================================ */}
        <View style={styles.sectionTitleRow}>
          <Text style={styles.sectionHeaderTitle}>Places Overview</Text>
        </View>

        <View style={styles.overviewCard}>
          {/* Col 1: Places */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="location-outline" size={15} color="#38BDF8" />
            </View>
            <Text style={styles.overviewNumber}>8</Text>
            <Text style={styles.overviewLabel}>Places</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Col 2: Favorites */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="heart-outline" size={15} color="#C084FC" />
            </View>
            <Text style={styles.overviewNumber}>5</Text>
            <Text style={styles.overviewLabel}>Favorites</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Col 3: Countries */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
              <Ionicons name="globe-outline" size={15} color="#22D3EE" />
            </View>
            <Text style={styles.overviewNumber}>3</Text>
            <Text style={styles.overviewLabel}>Countries</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Col 4: Visited */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
              <Ionicons name="checkmark-circle-outline" size={15} color="#34D399" />
            </View>
            <Text style={styles.overviewNumber}>6</Text>
            <Text style={styles.overviewLabel}>Visited</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SEARCH BAR                                                   */}
        {/* ============================================================ */}
        <View style={styles.searchBarContainer}>
          <Ionicons name="search-outline" size={18} color="#94A3B8" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search places..."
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
        {/* SECTION: My Places                                           */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>My Places</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('VisitedPlaces')}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.viewAllText}>View all  ›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.placesContinuousCard}>
          {filteredPlaces.map((place, index) => {
            const isLast = index === filteredPlaces.length - 1;
            return (
              <View key={place.id}>
                <TouchableOpacity
                  style={styles.placeRow}
                  onPress={() => navigation.navigate('PlaceDetails', { id: place.id })}
                  activeOpacity={0.7}
                >
                  {/* Thumbnail Image */}
                  <Image source={{ uri: place.image }} style={styles.placeThumbnail} resizeMode="cover" />

                  {/* Icon Badge */}
                  <View style={[styles.placeIconBox, { backgroundColor: place.badgeBg }]}>
                    <Ionicons name="location" size={14} color={place.badgeColor} />
                  </View>

                  {/* Place Details */}
                  <View style={styles.placeInfoCol}>
                    <Text style={styles.placeNameText} numberOfLines={1}>
                      {place.name}
                    </Text>
                    <Text style={styles.placeLocationText} numberOfLines={1}>
                      {place.locationText}
                    </Text>
                    <Text style={styles.placeMetaStatusText} numberOfLines={1}>
                      <Text style={{ color: place.statusDotColor }}>● </Text>
                      {place.status} • {place.dateRange}
                    </Text>
                  </View>

                  <Ionicons name="chevron-forward" size={16} color="#64748B" style={styles.placeChevron} />
                </TouchableOpacity>

                {!isLast && <View style={styles.placeRowDivider} />}
              </View>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* SECTION: Favorites + Explore Places (Side-by-Side)           */}
        {/* ============================================================ */}
        <View style={styles.sideBySideRow}>
          {/* Left Block: Favorites */}
          <View style={styles.favoritesBlock}>
            <View style={styles.subSectionHeaderRow}>
              <Text style={styles.subSectionTitle}>Favorites</Text>
              <TouchableOpacity
                onPress={() => setActiveFilter('Favorites')}
                activeOpacity={0.7}
              >
                <Text style={styles.subViewAllText}>View all</Text>
              </TouchableOpacity>
            </View>

            {/* 3 Vertical Compact Image Cards */}
            <View style={styles.favoritesCardsRow}>
              {ALL_PLACES.slice(0, 3).map((fav) => {
                const isFav = favoriteIds.includes(fav.id);
                return (
                  <TouchableOpacity
                    key={fav.id}
                    style={styles.favoriteImageCard}
                    onPress={() => navigation.navigate('PlaceDetails', { id: fav.id })}
                    activeOpacity={0.8}
                  >
                    <ImageBackground
                      source={{ uri: fav.image }}
                      style={styles.favoriteCardBg}
                      imageStyle={styles.favoriteCardRadius}
                    >
                      {/* Top Heart Icon */}
                      <TouchableOpacity
                        style={styles.favoriteHeartBtn}
                        onPress={() => toggleFavorite(fav.id)}
                        hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                      >
                        <Ionicons
                          name={isFav ? 'heart' : 'heart-outline'}
                          size={13}
                          color={isFav ? '#F43F5E' : '#F5F7FF'}
                        />
                      </TouchableOpacity>

                      {/* Bottom Gradient Overlay */}
                      <View style={styles.favoriteBottomOverlay}>
                        <Text style={styles.favoriteTitle} numberOfLines={1}>
                          {fav.name}
                        </Text>
                        <Text style={styles.favoriteSubtitle} numberOfLines={1}>
                          {fav.subtitle}
                        </Text>
                      </View>
                    </ImageBackground>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Right Block: Explore Places Map */}
          <View style={styles.exploreMapBlock}>
            <View style={styles.subSectionHeaderRow}>
              <Text style={styles.subSectionTitle}>Explore Places</Text>
            </View>

            <TouchableOpacity
              style={styles.exploreMapCard}
              onPress={() => navigation.navigate('VisitedPlaces')}
              activeOpacity={0.85}
            >
              {/* Dark Map Vector Graphic */}
              <View style={styles.exploreMapGraphic}>
                <Svg width="100%" height={90} viewBox="0 0 160 90">
                  <Defs>
                    <SvgLinearGradient id="mapMiniBg" x1="0" y1="0" x2="1" y2="1">
                      <Stop offset="0%" stopColor="#0B132B" stopOpacity="0.9" />
                      <Stop offset="100%" stopColor="#060A16" stopOpacity="0.98" />
                    </SvgLinearGradient>
                  </Defs>
                  <Rect width="100%" height="90" fill="url(#mapMiniBg)" rx="12" />

                  {/* World Map Dotted Pattern */}
                  <Circle cx="25" cy="30" r="1.2" fill="#1E3A8A" opacity="0.6" />
                  <Circle cx="35" cy="25" r="1.2" fill="#1E3A8A" opacity="0.6" />
                  <Circle cx="40" cy="35" r="1.2" fill="#1E3A8A" opacity="0.6" />
                  <Circle cx="75" cy="28" r="1.2" fill="#1E3A8A" opacity="0.6" />
                  <Circle cx="85" cy="32" r="1.2" fill="#1E3A8A" opacity="0.6" />
                  <Circle cx="95" cy="26" r="1.2" fill="#1E3A8A" opacity="0.6" />
                  <Circle cx="110" cy="32" r="1.2" fill="#1E3A8A" opacity="0.6" />
                  <Circle cx="120" cy="40" r="1.2" fill="#1E3A8A" opacity="0.6" />
                  <Circle cx="105" cy="50" r="1.2" fill="#1E3A8A" opacity="0.6" />

                  {/* Glowing Cyan Nodes & Route */}
                  <Circle cx="40" cy="35" r="2.5" fill="#22D3EE" />
                  <Circle cx="85" cy="32" r="2.5" fill="#38BDF8" />
                  <Circle cx="105" cy="50" r="3" fill="#8B5CF6" />
                  <Circle cx="120" cy="40" r="2.5" fill="#22D3EE" />

                  <Path
                    d="M 40 35 Q 70 18 85 32 T 105 50"
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="1.2"
                    strokeDasharray="3 2"
                  />
                </Svg>
              </View>

              {/* Map Stats & Explore Link */}
              <View style={styles.exploreMapFooter}>
                <View style={styles.exploreStatsRow}>
                  <View style={styles.exploreStatItem}>
                    <Text style={styles.exploreStatNum}>8</Text>
                    <Text style={styles.exploreStatLabel}>Places Visited</Text>
                  </View>
                  <View style={styles.exploreStatItem}>
                    <Text style={styles.exploreStatNum}>3</Text>
                    <Text style={styles.exploreStatLabel}>Countries</Text>
                  </View>
                </View>

                <View style={styles.exploreMapLinkRow}>
                  <Text style={styles.exploreMapLinkText}>Explore Map →</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Recently Added                                      */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>Recently Added</Text>
        </View>

        <View style={styles.recentlyAddedCard}>
          {RECENTLY_ADDED.map((item, index) => {
            const isLast = index === RECENTLY_ADDED.length - 1;
            return (
              <View key={item.id}>
                <TouchableOpacity style={styles.recentItemRow} activeOpacity={0.7}>
                  <View style={[styles.recentIconBox, { backgroundColor: item.iconBg }]}>
                    <Ionicons name={item.icon as any} size={14} color={item.iconColor} />
                  </View>

                  <View style={styles.recentInfoWrapper}>
                    <Text style={styles.recentItemTitle} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text style={styles.recentItemSubtitle} numberOfLines={1}>
                      {item.subtitle}
                    </Text>
                  </View>

                  <Text style={styles.recentItemDate}>{item.date}</Text>
                  <Ionicons name="chevron-forward" size={16} color="#64748B" style={styles.recentChevron} />
                </TouchableOpacity>
                {!isLast && <View style={styles.recentItemDivider} />}
              </View>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* SECTION: Quick Actions                                       */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionHeaderTitle}>Quick Actions</Text>

          <View style={styles.quickActionsGrid}>
            {/* Action 1: Add Place */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('AddEditTrip')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="location-outline" size={16} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionText}>+ Add Place</Text>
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

            {/* Action 4: Bucket List */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('BucketList')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <Ionicons name="bookmark-outline" size={16} color="#F59E0B" />
              </View>
              <Text style={styles.quickActionText}>Bucket List</Text>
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
    fontSize: 11.5,
    color: '#9CA6B8',
    marginTop: 1,
    lineHeight: 15,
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
  heroFavoriteLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#CBD5E1',
    marginBottom: 2,
  },
  heroDestinationTitle: {
    fontSize: 32,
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
  heroCategoryText: {
    fontSize: 11,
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
    marginBottom: 8,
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
  heroDateFooter: {
    fontSize: 11.5,
    color: '#CBD5E1',
  },
  heroMarkerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  heroMarkerCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: '#38BDF8',
    backgroundColor: 'rgba(8, 20, 40, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 6,
  },

  /* Section Titles */
  sectionTitleRow: {
    marginBottom: 8,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionHeaderTitle: {
    fontSize: 15.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  viewAllText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#38BDF8',
  },

  /* Overview Card (4 Columns) */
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

  /* My Places Continuous Card */
  placesContinuousCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 14,
  },
  placeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
  },
  placeThumbnail: {
    width: 52,
    height: 38,
    borderRadius: 8,
    marginRight: 8,
  },
  placeIconBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  placeInfoCol: {
    flex: 1,
    justifyContent: 'center',
    marginRight: 4,
  },
  placeNameText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  placeLocationText: {
    fontSize: 11,
    color: '#9CA6B8',
    marginBottom: 1,
  },
  placeMetaStatusText: {
    fontSize: 10.5,
    color: '#94A3B8',
  },
  placeChevron: {
    marginLeft: 2,
  },
  placeRowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },

  /* Side-by-Side: Favorites + Explore Places */
  sideBySideRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
    alignItems: 'stretch',
  },
  favoritesBlock: {
    flex: 1.25,
  },
  exploreMapBlock: {
    flex: 1,
  },
  subSectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  subSectionTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  subViewAllText: {
    fontSize: 11.5,
    color: '#38BDF8',
    fontWeight: '500',
  },
  favoritesCardsRow: {
    flexDirection: 'row',
    gap: 5,
  },
  favoriteImageCard: {
    flex: 1,
    height: 115,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
  },
  favoriteCardBg: {
    width: '100%',
    height: '100%',
    justifyContent: 'space-between',
  },
  favoriteCardRadius: {
    borderRadius: 12,
  },
  favoriteHeartBtn: {
    alignSelf: 'flex-end',
    padding: 5,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    borderRadius: 10,
    margin: 4,
  },
  favoriteBottomOverlay: {
    padding: 4,
    backgroundColor: 'rgba(2, 6, 23, 0.75)',
  },
  favoriteTitle: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  favoriteSubtitle: {
    fontSize: 8.5,
    color: '#CBD5E1',
  },

  /* Explore Places Map Card */
  exploreMapCard: {
    borderRadius: 14,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 6,
    flex: 1,
    justifyContent: 'space-between',
  },
  exploreMapGraphic: {
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 4,
  },
  exploreMapFooter: {
    paddingHorizontal: 2,
  },
  exploreStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  exploreStatItem: {
    alignItems: 'flex-start',
  },
  exploreStatNum: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  exploreStatLabel: {
    fontSize: 8.5,
    color: '#9CA6B8',
  },
  exploreMapLinkRow: {
    alignItems: 'flex-end',
  },
  exploreMapLinkText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#38BDF8',
  },

  /* Recently Added */
  recentlyAddedCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 14,
  },
  recentItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  recentIconBox: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  recentInfoWrapper: {
    flex: 1,
  },
  recentItemTitle: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  recentItemSubtitle: {
    fontSize: 10,
    color: '#94A3B8',
  },
  recentItemDate: {
    fontSize: 10.5,
    color: '#94A3B8',
    marginRight: 4,
  },
  recentChevron: {
    marginLeft: 2,
  },
  recentItemDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },

  /* Quick Actions */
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
