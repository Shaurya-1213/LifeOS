import React, { useState } from 'react';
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
} from 'react-native-svg';

import { usePlace } from '../api/hooks';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

// Memory Images matching UI-24 reference
const MEMORY_IMAGES = [
  {
    id: 'm1',
    uri: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500&auto=format&fit=crop&q=80',
    title: 'Sunset at Baga Beach',
  },
  {
    id: 'm2',
    uri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&auto=format&fit=crop&q=80',
    title: 'Palm Coast Walkway',
  },
  {
    id: 'm3',
    uri: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&auto=format&fit=crop&q=80',
    title: 'Beachside Evening Dining',
  },
];

export function PlaceDetailsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const placeId = route.params?.id || 'p_goa';

  const { data: _placeBackend } = usePlace(placeId);
  const showToast = useToastStore((s) => s.showToast);

  const [isFavorite, setIsFavorite] = useState(true);
  const [moreMenuVisible, setMoreMenuVisible] = useState(false);

  const toggleFavorite = () => {
    setIsFavorite((prev) => {
      const next = !prev;
      showToast(next ? 'Added to favorites' : 'Removed from favorites', 'info');
      return next;
    });
  };

  const handleDeletePlace = () => {
    setMoreMenuVisible(false);
    Alert.alert('Delete Place', 'Are you sure you want to delete Goa from your saved places?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          showToast('Place deleted', 'success');
          navigation.goBack();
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
            <SvgLinearGradient id="placeDetailsGlow" x1="0.8" y1="0" x2="0.95" y2="0.95">
              <Stop offset="0%" stopColor="#0369A1" stopOpacity="0.45" />
              <Stop offset="50%" stopColor="#1E1B4B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={420} fill="url(#placeDetailsGlow)" />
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
        {/* HEADER: Back Button + Location Badge + Title/Subtitle + More */}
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
              <Ionicons name="location" size={22} color="#38BDF8" />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Goa</Text>
              <Text style={styles.headerSubtitle}>India · Beach · Favorite</Text>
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
        {/* GOA HERO CARD                                                */}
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
                  <Text style={styles.heroDestinationTitle}>Goa</Text>
                  <Text style={styles.heroCountryText}>📍 India</Text>
                  <Text style={styles.heroCategoryText}>Beach • Relaxation • Favorite</Text>

                  <View style={styles.heroStatusPill}>
                    <View style={styles.heroStatusDot} />
                    <Text style={styles.heroStatusText}>Visited</Text>
                  </View>

                  <Text style={styles.heroDateFooter}>📅  Visited Aug 12 – Aug 16</Text>
                </View>

                {/* Right Floating Favorite Heart Button */}
                <TouchableOpacity
                  style={[styles.heroFavoriteBtn, isFavorite && styles.heroFavoriteBtnActive]}
                  onPress={toggleFavorite}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={isFavorite ? 'heart' : 'heart-outline'}
                    size={22}
                    color={isFavorite ? '#C084FC' : '#F5F7FF'}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* ============================================================ */}
        {/* PLACE OVERVIEW (4 Equal Columns)                             */}
        {/* ============================================================ */}
        <View style={styles.overviewSectionWrapper}>
          <Text style={styles.sectionHeaderTitle}>Place Overview</Text>

          <View style={styles.overviewCard}>
            {/* Col 1: Visits */}
            <View style={styles.overviewCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="location-outline" size={15} color="#38BDF8" />
              </View>
              <Text style={styles.overviewNumber}>8</Text>
              <Text style={styles.overviewLabel}>Visits</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 2: Favorite */}
            <View style={styles.overviewCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="heart-outline" size={15} color="#C084FC" />
              </View>
              <Text style={styles.overviewNumber}>1</Text>
              <Text style={styles.overviewLabel}>Favorite</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 3: Days */}
            <View style={styles.overviewCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="calendar-outline" size={15} color="#22D3EE" />
              </View>
              <Text style={styles.overviewNumber}>5</Text>
              <Text style={styles.overviewLabel}>Days</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 4: Visited */}
            <View style={styles.overviewCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                <Ionicons name="checkmark-circle-outline" size={15} color="#34D399" />
              </View>
              <Ionicons name="checkmark" size={16} color="#34D399" style={{ marginBottom: 1, marginTop: 2 }} />
              <Text style={styles.overviewLabel}>Visited</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* TWO-COLUMN SECTION 1: About Goa + Visit Information          */}
        {/* ============================================================ */}
        <View style={styles.twoColumnRow}>
          {/* Left: About Goa */}
          <View style={styles.columnBlock}>
            <View style={styles.compactGlassCard}>
              <Text style={styles.compactCardTitle}>About Goa</Text>
              <Text style={styles.aboutDescriptionText}>
                A favorite beach destination for relaxing, exploring the coast and enjoying the sunset.
              </Text>

              {/* 4 Category Pills */}
              <View style={styles.categoryPillsGrid}>
                <View style={[styles.categoryPill, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                  <Text style={[styles.categoryPillText, { color: '#38BDF8' }]}>Beach</Text>
                </View>
                <View style={[styles.categoryPill, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                  <Text style={[styles.categoryPillText, { color: '#C084FC' }]}>Relaxation</Text>
                </View>
                <View style={[styles.categoryPill, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                  <Text style={[styles.categoryPillText, { color: '#F59E0B' }]}>Food</Text>
                </View>
                <View style={[styles.categoryPill, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                  <Text style={[styles.categoryPillText, { color: '#34D399' }]}>Nature</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Right: Visit Information */}
          <View style={styles.columnBlock}>
            <View style={styles.compactGlassCard}>
              <Text style={styles.compactCardTitle}>Visit Information</Text>

              {/* Row 1: Last Visit */}
              <TouchableOpacity style={styles.visitInfoRow} activeOpacity={0.7}>
                <View style={[styles.visitIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                  <Ionicons name="calendar-outline" size={12} color="#38BDF8" />
                </View>
                <View style={styles.visitTextCol}>
                  <Text style={styles.visitLabel}>Last Visit</Text>
                  <Text style={styles.visitValue}>Aug 12 – Aug 16</Text>
                </View>
                <Ionicons name="chevron-forward" size={12} color="#64748B" />
              </TouchableOpacity>

              <View style={styles.compactDivider} />

              {/* Row 2: Total Visits */}
              <TouchableOpacity style={styles.visitInfoRow} activeOpacity={0.7}>
                <View style={[styles.visitIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                  <Ionicons name="location-outline" size={12} color="#38BDF8" />
                </View>
                <View style={styles.visitTextCol}>
                  <Text style={styles.visitLabel}>Total Visits</Text>
                  <Text style={styles.visitValue}>1 visit</Text>
                </View>
                <Ionicons name="chevron-forward" size={12} color="#64748B" />
              </TouchableOpacity>

              <View style={styles.compactDivider} />

              {/* Row 3: Favorite */}
              <TouchableOpacity style={styles.visitInfoRow} activeOpacity={0.7}>
                <View style={[styles.visitIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                  <Ionicons name="heart-outline" size={12} color="#C084FC" />
                </View>
                <View style={styles.visitTextCol}>
                  <Text style={styles.visitLabel}>Favorite</Text>
                  <Text style={styles.visitValue}>{isFavorite ? 'Yes' : 'No'}</Text>
                </View>
                <Ionicons name="chevron-forward" size={12} color="#64748B" />
              </TouchableOpacity>

              <View style={styles.compactDivider} />

              {/* Row 4: Country */}
              <TouchableOpacity style={styles.visitInfoRow} activeOpacity={0.7}>
                <View style={[styles.visitIconBox, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                  <Ionicons name="globe-outline" size={12} color="#22D3EE" />
                </View>
                <View style={styles.visitTextCol}>
                  <Text style={styles.visitLabel}>Country</Text>
                  <Text style={styles.visitValue}>India</Text>
                </View>
                <Ionicons name="chevron-forward" size={12} color="#64748B" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Memories                                            */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>Memories</Text>
          <TouchableOpacity
            onPress={() => showToast('Viewing all memories', 'info')}
            activeOpacity={0.7}
          >
            <Text style={styles.viewAllText}>View all →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.memoriesRow}>
          {MEMORY_IMAGES.map((mem, index) => {
            const isFirst = index === 0;
            return (
              <TouchableOpacity
                key={mem.id}
                style={[styles.memoryImageCard, isFirst && styles.memoryImageCardHighlighted]}
                activeOpacity={0.8}
                onPress={() => showToast(mem.title, 'info')}
              >
                <Image source={{ uri: mem.uri }} style={styles.memoryImage} resizeMode="cover" />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* TWO-COLUMN SECTION 2: Things to Remember + Trips to Place    */}
        {/* ============================================================ */}
        <View style={styles.twoColumnRow}>
          {/* Left: Things to Remember */}
          <View style={styles.columnBlock}>
            <Text style={styles.columnSectionTitle}>Things to Remember</Text>

            <View style={styles.compactGlassCard}>
              {/* Row 1: Baga Beach */}
              <TouchableOpacity style={styles.thingRow} activeOpacity={0.7}>
                <View style={[styles.thingIconBox, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                  <Ionicons name="leaf-outline" size={12} color="#22D3EE" />
                </View>
                <View style={styles.thingTextCol}>
                  <Text style={styles.thingTitleText}>Baga Beach</Text>
                  <Text style={styles.thingSubText}>Beach</Text>
                </View>
                <Ionicons name="chevron-forward" size={12} color="#64748B" />
              </TouchableOpacity>

              <View style={styles.compactDivider} />

              {/* Row 2: Sunset Beach Walk */}
              <TouchableOpacity style={styles.thingRow} activeOpacity={0.7}>
                <View style={[styles.thingIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                  <Ionicons name="walk-outline" size={12} color="#C084FC" />
                </View>
                <View style={styles.thingTextCol}>
                  <Text style={styles.thingTitleText}>Sunset Beach Walk</Text>
                  <Text style={styles.thingSubText}>Activity</Text>
                </View>
                <Ionicons name="chevron-forward" size={12} color="#64748B" />
              </TouchableOpacity>

              <View style={styles.compactDivider} />

              {/* Row 3: The Oberoi Goa */}
              <TouchableOpacity style={styles.thingRow} activeOpacity={0.7}>
                <View style={[styles.thingIconBox, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                  <Ionicons name="bed-outline" size={12} color="#34D399" />
                </View>
                <View style={styles.thingTextCol}>
                  <Text style={styles.thingTitleText}>The Oberoi Goa</Text>
                  <Text style={styles.thingSubText}>Stay</Text>
                </View>
                <Ionicons name="chevron-forward" size={12} color="#64748B" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Right: Trips to this Place */}
          <View style={styles.columnBlock}>
            <View style={styles.subHeaderRow}>
              <Text style={styles.columnSectionTitle}>Trips to this Place</Text>
              <TouchableOpacity onPress={() => navigation.navigate('TripList')} activeOpacity={0.7}>
                <Text style={styles.subViewAllLink}>View all →</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.compactGlassCard}>
              {/* Item 1: Goa Trip */}
              <TouchableOpacity
                style={styles.tripToPlaceRow}
                onPress={() => navigation.navigate('TripDetails', { id: 'trip_1' })}
                activeOpacity={0.7}
              >
                <Image
                  source={{ uri: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=200&auto=format&fit=crop&q=80' }}
                  style={styles.tripThumb}
                />
                <View style={styles.tripTextCol}>
                  <Text style={styles.tripTitleText}>Goa Trip</Text>
                  <Text style={styles.tripMetaText}>Aug 12 – Aug 16 · 5 days</Text>
                  <Text style={styles.tripCompletedText}>● Completed</Text>
                </View>
                <Ionicons name="chevron-forward" size={12} color="#64748B" />
              </TouchableOpacity>

              <View style={styles.compactDivider} />

              {/* Item 2: The Oberoi Goa Stay */}
              <TouchableOpacity style={styles.thingRow} activeOpacity={0.7}>
                <View style={[styles.thingIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                  <Ionicons name="bed-outline" size={12} color="#F59E0B" />
                </View>
                <View style={styles.thingTextCol}>
                  <Text style={styles.thingTitleText}>The Oberoi Goa</Text>
                  <Text style={styles.thingSubText}>Stay</Text>
                </View>
                <Ionicons name="chevron-forward" size={12} color="#64748B" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Location                                            */}
        {/* ============================================================ */}
        <View style={styles.sectionGroup}>
          <Text style={styles.sectionHeaderTitle}>Location</Text>

          <TouchableOpacity
            style={styles.locationMapCard}
            onPress={() => navigation.navigate('VisitedPlaces')}
            activeOpacity={0.88}
          >
            {/* Vector Dark World Map with Goa Marker */}
            <View style={styles.mapGraphicWrapper}>
              <Svg width="100%" height={140} viewBox="0 0 340 140">
                <Defs>
                  <SvgLinearGradient id="locMapBg" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0%" stopColor="#0B132B" stopOpacity="0.9" />
                    <Stop offset="100%" stopColor="#060A16" stopOpacity="0.98" />
                  </SvgLinearGradient>
                </Defs>
                <Rect width="100%" height={140} fill="url(#locMapBg)" rx="16" />

                {/* Dotted World Map Grid */}
                {/* Americas Dots */}
                <Circle cx="30" cy="40" r="1.5" fill="#1E3A8A" opacity="0.6" />
                <Circle cx="45" cy="35" r="1.5" fill="#1E3A8A" opacity="0.6" />
                <Circle cx="40" cy="65" r="1.5" fill="#1E3A8A" opacity="0.6" />

                {/* Europe/Asia Dots */}
                <Circle cx="120" cy="35" r="1.5" fill="#1E3A8A" opacity="0.6" />
                <Circle cx="140" cy="40" r="1.5" fill="#1E3A8A" opacity="0.6" />
                <Circle cx="170" cy="45" r="1.5" fill="#1E3A8A" opacity="0.6" />
                <Circle cx="190" cy="50" r="1.5" fill="#1E3A8A" opacity="0.6" />
                <Circle cx="210" cy="45" r="1.5" fill="#1E3A8A" opacity="0.6" />
                <Circle cx="230" cy="55" r="1.5" fill="#1E3A8A" opacity="0.6" />
                <Circle cx="250" cy="65" r="1.5" fill="#1E3A8A" opacity="0.6" />

                {/* Cyan Glowing Nodes */}
                <Circle cx="45" cy="35" r="3" fill="#22D3EE" />
                <Circle cx="120" cy="35" r="3" fill="#22D3EE" />
                <Circle cx="230" cy="55" r="3" fill="#22D3EE" />

                {/* Subtle Flight/Connection Path to India */}
                <Path
                  d="M 45 35 Q 120 15 155 68"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="1.2"
                  strokeDasharray="4 3"
                  strokeOpacity="0.6"
                />

                {/* Highlighted Goa Location Marker in India */}
                <Circle cx="155" cy="68" r="8" fill="rgba(56, 189, 248, 0.25)" />
                <Circle cx="155" cy="68" r="4.5" fill="#38BDF8" />
                <Circle cx="155" cy="68" r="2" fill="#020409" />
              </Svg>

              {/* Goa Pin Label overlay */}
              <View style={styles.mapGoaLabel}>
                <Ionicons name="location" size={13} color="#38BDF8" />
                <Text style={styles.mapGoaLabelText}>Goa</Text>
              </View>

              {/* Bottom Footer Info */}
              <View style={styles.mapFooterRow}>
                <Text style={styles.mapFooterLocationText}>📍 Goa, India</Text>
                <Text style={styles.mapFooterOpenText}>Open Map →</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Quick Actions                                       */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionHeaderTitle}>Quick Actions</Text>

          <View style={styles.quickActionsGrid}>
            {/* Action 1: Add Memory */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => showToast('Add memory flow', 'info')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="image-outline" size={16} color="#C084FC" />
              </View>
              <Text style={styles.quickActionText}>Add Memory</Text>
            </TouchableOpacity>

            {/* Action 2: Add Visit */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('AddEditTrip')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="location-outline" size={16} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionText}>Add Visit</Text>
            </TouchableOpacity>

            {/* Action 3: Add Activity */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('ItineraryPlanner', { tripId: 'trip_goa' })}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <Ionicons name="sparkles-outline" size={16} color="#F59E0B" />
              </View>
              <Text style={styles.quickActionText}>Add Activity</Text>
            </TouchableOpacity>

            {/* Action 4: Add to Trip */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('AddEditTrip')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="airplane-outline" size={16} color="#22D3EE" />
              </View>
              <Text style={styles.quickActionText}>Add to Trip</Text>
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
            <Text style={styles.moreMenuTitle}>Goa Place Options</Text>

            <TouchableOpacity
              style={styles.moreMenuItem}
              onPress={() => {
                setMoreMenuVisible(false);
                navigation.navigate('AddEditTrip');
              }}
            >
              <Ionicons name="pencil-outline" size={18} color="#38BDF8" style={{ marginRight: 12 }} />
              <Text style={styles.moreMenuItemText}>Edit Place</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.moreMenuItem}
              onPress={() => {
                setMoreMenuVisible(false);
                showToast('Place link copied to clipboard', 'info');
              }}
            >
              <Ionicons name="share-social-outline" size={18} color="#C084FC" style={{ marginRight: 12 }} />
              <Text style={styles.moreMenuItemText}>Share</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.moreMenuItem}
              onPress={() => {
                setMoreMenuVisible(false);
                showToast('Add memory modal opened', 'info');
              }}
            >
              <Ionicons name="camera-outline" size={18} color="#34D399" style={{ marginRight: 12 }} />
              <Text style={styles.moreMenuItemText}>Add Memory</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.moreMenuItem}
              onPress={() => {
                setMoreMenuVisible(false);
                showToast('Place archived', 'info');
              }}
            >
              <Ionicons name="archive-outline" size={18} color="#F59E0B" style={{ marginRight: 12 }} />
              <Text style={styles.moreMenuItemText}>Archive</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.moreMenuItem, { borderBottomWidth: 0 }]}
              onPress={handleDeletePlace}
            >
              <Ionicons name="trash-outline" size={18} color="#F87171" style={{ marginRight: 12 }} />
              <Text style={[styles.moreMenuItemText, { color: '#F87171' }]}>Delete</Text>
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
  heroTopRow: {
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
  heroFavoriteBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(8, 20, 40, 0.85)',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroFavoriteBtnActive: {
    borderColor: '#C084FC',
    backgroundColor: 'rgba(30, 15, 50, 0.9)',
    shadowColor: '#C084FC',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 5,
  },

  /* Overview Card */
  overviewSectionWrapper: {
    marginBottom: 14,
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
    marginTop: 8,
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

  /* Section Title & Headers */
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
  columnSectionTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 8,
  },
  subHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  subViewAllLink: {
    fontSize: 11.5,
    color: '#38BDF8',
    fontWeight: '500',
  },

  /* Two Column Rows */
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
  aboutDescriptionText: {
    fontSize: 10.5,
    color: '#CBD5E1',
    lineHeight: 14,
    marginBottom: 10,
  },
  categoryPillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  categoryPill: {
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  categoryPillText: {
    fontSize: 9.5,
    fontWeight: '600',
  },

  /* Visit Info Rows */
  visitInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  visitIconBox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  visitTextCol: {
    flex: 1,
    marginRight: 4,
  },
  visitLabel: {
    fontSize: 9.5,
    color: '#9CA6B8',
  },
  visitValue: {
    fontSize: 11,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  compactDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginVertical: 4,
  },

  /* Memories */
  memoriesRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 14,
  },
  memoryImageCard: {
    flex: 1,
    height: 80,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
  },
  memoryImageCardHighlighted: {
    borderColor: '#38BDF8',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 3,
  },
  memoryImage: {
    width: '100%',
    height: '100%',
  },

  /* Things to Remember Rows */
  thingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  thingIconBox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  thingTextCol: {
    flex: 1,
    marginRight: 4,
  },
  thingTitleText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  thingSubText: {
    fontSize: 9.5,
    color: '#94A3B8',
  },

  /* Trips to this Place Rows */
  tripToPlaceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  tripThumb: {
    width: 44,
    height: 32,
    borderRadius: 6,
    marginRight: 6,
  },
  tripTextCol: {
    flex: 1,
    marginRight: 4,
  },
  tripTitleText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  tripMetaText: {
    fontSize: 9,
    color: '#94A3B8',
  },
  tripCompletedText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#34D399',
    marginTop: 1,
  },

  /* Location Section */
  sectionGroup: {
    marginBottom: 14,
  },
  locationMapCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    overflow: 'hidden',
    marginTop: 8,
  },
  mapGraphicWrapper: {
    position: 'relative',
    height: 140,
  },
  mapGoaLabel: {
    position: 'absolute',
    left: '46%',
    top: '40%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    borderWidth: 1,
    borderColor: '#38BDF8',
    borderRadius: 8,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  mapGoaLabelText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#F5F7FF',
    marginLeft: 2,
  },
  mapFooterRow: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mapFooterLocationText: {
    fontSize: 12,
    color: '#CBD5E1',
    fontWeight: '500',
  },
  mapFooterOpenText: {
    fontSize: 12,
    color: '#38BDF8',
    fontWeight: '600',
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
