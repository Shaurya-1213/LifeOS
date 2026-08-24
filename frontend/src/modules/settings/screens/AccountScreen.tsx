import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
  Platform,
  Alert,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Rect,
  Path,
} from 'react-native-svg';

import { useAuth } from '@/core/auth/AuthProvider';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';

export function AccountScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { availableWorkspaces, activeWorkspaceId } = useActiveWorkspaceStore();

  // Active workspace data
  const activeWorkspace =
    availableWorkspaces.find((w) => w.id === activeWorkspaceId) || availableWorkspaces[0];

  // Dynamic user data with defaults matching the design system
  const userName = 'Shaurya';
  const userEmail = 'shaurya@example.com';
  const userPhone = 'Not added';
  const userDob = 'Not added';
  const memberSince = '14 Aug 2024';
  const workspaceName = activeWorkspace?.name || 'Personal Workspace';
  const avatarUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop';

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      try {
        navigation.navigate('SettingsScreen');
      } catch {
        // Fallback
      }
    }
  };

  const handleCameraPress = () => {
    Alert.alert('Profile Photo', 'Upload or take a new profile picture.', [
      { text: 'Choose from Library', onPress: () => {} },
      { text: 'Take Photo', onPress: () => {} },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Profile editor opening soon.');
  };

  const handleRowPress = (title: string, value: string) => {
    Alert.alert(title, `Current value: ${value}`);
  };

  const handleWorkspacePress = () => {
    try {
      navigation.navigate('WorkspaceSettingsScreen');
    } catch {
      Alert.alert('Workspace', `Active Workspace: ${workspaceName}`);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Top Ambient Glow / Atmosphere */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={320}>
          <Defs>
            <SvgLinearGradient id="heroAmbientGrad" x1="0.5" y1="0" x2="0.5" y2="1">
              <Stop offset="0%" stopColor="#1E1B4B" stopOpacity="0.65" />
              <Stop offset="50%" stopColor="#0F172A" stopOpacity="0.3" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={320} fill="url(#heroAmbientGrad)" />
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
        {/* Header: Back Button + Account Title & Subtitle */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              Account
            </Text>
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              Manage your personal information
            </Text>
          </View>
        </View>

        {/* Profile Hero Card */}
        <View style={styles.heroCard}>
          {/* Card Inner Ambient Mesh Background */}
          <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
            <Svg width="100%" height="100%">
              <Defs>
                <SvgLinearGradient id="cardGrad" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#171C2E" stopOpacity="0.95" />
                  <Stop offset="60%" stopColor="#0E1322" stopOpacity="0.85" />
                  <Stop offset="100%" stopColor="#0B0F19" stopOpacity="0.9" />
                </SvgLinearGradient>
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" rx={24} fill="url(#cardGrad)" />
            </Svg>
          </View>

          {/* Top Row: Avatar + Info + Sparkle AI Decoration */}
          <View style={styles.heroTopRow}>
            {/* Avatar Container with Glowing Rim & Floating Camera Icon */}
            <View style={styles.avatarWrapper}>
              <View style={styles.avatarGlowRing}>
                {avatarUrl ? (
                  <Image
                    source={{ uri: avatarUrl }}
                    style={styles.avatarImage}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.avatarFallback}>
                    <Text style={styles.avatarInitials}>
                      {userName
                        .split(' ')
                        .map((n) => n[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase() || 'SM'}
                    </Text>
                  </View>
                )}
              </View>

              {/* Floating Camera Button */}
              <TouchableOpacity
                style={styles.cameraButton}
                onPress={handleCameraPress}
                activeOpacity={0.8}
                accessibilityRole="button"
                accessibilityLabel="Change profile photo"
              >
                <Ionicons name="camera-outline" size={15} color="#38BDF8" />
              </TouchableOpacity>
            </View>

            {/* Profile Info Details */}
            <View style={styles.heroInfoWrapper}>
              <Text style={styles.heroName} numberOfLines={1}>
                {userName}
              </Text>
              <Text style={styles.heroEmail} numberOfLines={1}>
                {userEmail}
              </Text>

              {/* Personal Account Pill */}
              <View style={styles.accountBadgePill}>
                <Ionicons name="person-outline" size={12} color="#AEB6C7" />
                <Text style={styles.accountBadgeText}>Personal Account</Text>
              </View>
            </View>

            {/* Decorative LifeOS AI Sparkle Motif (Top-Right) */}
            <View style={styles.sparkleContainer} pointerEvents="none">
              <Svg width={36} height={36} viewBox="0 0 36 36">
                <Defs>
                  <SvgLinearGradient id="sparkleGrad" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0%" stopColor="#818CF8" />
                    <Stop offset="60%" stopColor="#6366F1" />
                    <Stop offset="100%" stopColor="#3B82F6" />
                  </SvgLinearGradient>
                </Defs>
                {/* 4-Point Primary Star */}
                <Path
                  d="M18 4 C18 11 21 14 28 18 C21 22 18 25 18 32 C18 25 15 22 8 18 C15 14 18 11 18 4 Z"
                  fill="url(#sparkleGrad)"
                />
                {/* Micro Sparkle Star 1 */}
                <Path
                  d="M29 6 C29 8 30 9 32 10 C30 11 29 12 29 14 C29 12 28 11 26 10 C28 9 29 8 29 6 Z"
                  fill="#C084FC"
                />
                {/* Micro Sparkle Star 2 */}
                <Path
                  d="M7 26 C7 27.5 7.8 28.2 9.5 29 C7.8 29.8 7 30.5 7 32 C7 30.5 6.2 29.8 4.5 29 C6.2 28.2 7 27.5 7 26 Z"
                  fill="#818CF8"
                />
              </Svg>
            </View>
          </View>

          {/* Bottom Full-Width Gradient Edit Profile Button */}
          <TouchableOpacity
            style={styles.editProfileButton}
            onPress={handleEditProfile}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Edit Profile"
          >
            {/* Button Gradient Fill */}
            <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
              <Svg width="100%" height="100%">
                <Defs>
                  <SvgLinearGradient id="btnGrad" x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0%" stopColor="#2563EB" />
                    <Stop offset="50%" stopColor="#4F46E5" />
                    <Stop offset="100%" stopColor="#7C3AED" />
                  </SvgLinearGradient>
                </Defs>
                <Rect x="0" y="0" width="100%" height="100%" rx={14} fill="url(#btnGrad)" />
              </Svg>
            </View>

            <View style={styles.editButtonContent}>
              <Ionicons name="pencil-outline" size={16} color="#FFFFFF" />
              <Text style={styles.editButtonText}>Edit Profile</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Section 1: Personal Information */}
        <Text style={styles.sectionHeader}>Personal Information</Text>

        <View style={styles.glassCard}>
          {/* Row 1: Full Name */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => handleRowPress('Full Name', userName)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="person-outline" size={20} color="#3B82F6" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Full Name</Text>
              <Text style={styles.rowValue} numberOfLines={1}>
                {userName}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 2: Email */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => handleRowPress('Email', userEmail)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="mail-outline" size={20} color="#3B82F6" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Email</Text>
              <Text style={styles.rowValue} numberOfLines={1}>
                {userEmail}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 3: Phone */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => handleRowPress('Phone', userPhone)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="call-outline" size={20} color="#A855F7" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Phone</Text>
              <Text style={styles.rowValue} numberOfLines={1}>
                {userPhone}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 4: Date of Birth */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => handleRowPress('Date of Birth', userDob)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(217, 70, 239, 0.15)' }]}>
              <Ionicons name="calendar-outline" size={20} color="#D946EF" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Date of Birth</Text>
              <Text style={styles.rowValue} numberOfLines={1}>
                {userDob}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* Section 2: Account */}
        <Text style={styles.sectionHeader}>Account</Text>

        <View style={styles.glassCard}>
          {/* Row 1: Account Status */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => handleRowPress('Account Status', 'Active')}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(34, 197, 94, 0.15)' }]}>
              <Ionicons name="shield-checkmark-outline" size={20} color="#22C55E" />
            </View>
            <View style={styles.rowContent}>
              <View style={styles.statusTitleRow}>
                <Text style={styles.rowTitle}>Account Status</Text>
                <View style={styles.statusPill}>
                  <Text style={styles.statusPillText}>Active</Text>
                </View>
              </View>
              <Text style={styles.rowValue} numberOfLines={1}>
                Your account is active and secure
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 2: Member Since */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => handleRowPress('Member Since', memberSince)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="time-outline" size={20} color="#3B82F6" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Member Since</Text>
              <Text style={styles.rowValue} numberOfLines={1}>
                {memberSince}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 3: Current Workspace */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handleWorkspacePress}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="briefcase-outline" size={20} color="#38BDF8" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Current Workspace</Text>
              <Text style={styles.rowValue} numberOfLines={1}>
                {workspaceName}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* Privacy & Security Notice */}
        <View style={styles.privacyNoticeContainer}>
          <Ionicons
            name="lock-closed-outline"
            size={16}
            color="#64748B"
            style={styles.privacyIcon}
          />
          <View style={styles.privacyTextWrapper}>
            <Text style={styles.privacyText}>
              Your information is private and secure.
            </Text>
            <Text style={styles.privacyText}>
              Only you can see your personal details.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const screenWidth = Dimensions.get('window').width;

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
    height: 320,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    marginTop: 4,
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  headerTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: screenWidth < 375 ? 28 : 32,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#A8AFBF',
    marginTop: 3,
    letterSpacing: -0.1,
  },
  heroCard: {
    borderRadius: 24,
    backgroundColor: 'rgba(15, 20, 32, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    padding: 18,
    overflow: 'hidden',
    marginBottom: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 18,
    elevation: 8,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  avatarWrapper: {
    position: 'relative',
    marginRight: 15,
  },
  avatarGlowRing: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 2.5,
    borderColor: '#6366F1',
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 6,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 43,
  },
  avatarFallback: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E1B4B',
  },
  avatarInitials: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  cameraButton: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#0F172A',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  heroInfoWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  heroName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.3,
  },
  heroEmail: {
    fontSize: 13.5,
    color: '#94A3B8',
    marginTop: 3,
  },
  accountBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3.5,
    marginTop: 8,
    alignSelf: 'flex-start',
    gap: 4,
  },
  accountBadgeText: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#AEB6C7',
  },
  sparkleContainer: {
    position: 'absolute',
    top: -2,
    right: 0,
    width: 36,
    height: 36,
  },
  editProfileButton: {
    marginTop: 18,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(192, 132, 252, 0.35)',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  editButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  editButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.1,
  },
  sectionHeader: {
    fontSize: 17,
    fontWeight: '600',
    color: '#F5F5F7',
    marginTop: 20,
    marginBottom: 10,
    letterSpacing: -0.2,
  },
  glassCard: {
    borderRadius: 22,
    backgroundColor: 'rgba(15, 20, 32, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 4,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    minHeight: 70,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  rowContent: {
    flex: 1,
    justifyContent: 'center',
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
    letterSpacing: -0.1,
  },
  rowValue: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 3,
  },
  statusTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusPill: {
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.3)',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 1.5,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#22C55E',
  },
  rowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    marginHorizontal: 16,
  },
  privacyNoticeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
    marginBottom: 16,
    paddingHorizontal: 20,
    gap: 8,
  },
  privacyIcon: {
    marginTop: 1,
  },
  privacyTextWrapper: {
    alignItems: 'center',
  },
  privacyText: {
    fontSize: 12.5,
    color: '#8E96A8',
    textAlign: 'center',
    lineHeight: 17,
  },
});
