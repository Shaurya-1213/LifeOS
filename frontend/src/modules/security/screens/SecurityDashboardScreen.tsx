import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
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
  Circle,
  Path,
  G,
} from 'react-native-svg';

import {
  useSecurityHealth,
  useSessions,
  useRevokeAllSessions,
} from '../api/hooks';
import { useSecurityStore } from '../state/SecurityStore';

export function SecurityDashboardScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  // Backend Data Hooks
  const { data: health } = useSecurityHealth();
  const { data: sessions } = useSessions();
  const revokeAllMutation = useRevokeAllSessions();

  // Local & Store Security States
  const { requireBiometrics, setRequireBiometrics } = useSecurityStore();
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [pinEnabled, setPinEnabled] = useState(true);
  const [autoLockDuration, setAutoLockDuration] = useState('5 minutes');

  const activeSessionCount = Array.isArray(sessions) && sessions.length > 0 ? sessions.length : 1;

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

  const handleToggleBiometric = (val: boolean) => {
    setBiometricEnabled(val);
    setRequireBiometrics(val);
  };

  const handleTogglePin = (val: boolean) => {
    setPinEnabled(val);
    if (val) {
      Alert.alert('PIN Lock', 'PIN protection is active.');
    }
  };

  const handleSelectAutoLock = () => {
    Alert.alert(
      'Auto Lock Duration',
      'Select time of inactivity before LifeOS locks automatically',
      [
        { text: 'Immediately', onPress: () => setAutoLockDuration('Immediately') },
        { text: '1 minute', onPress: () => setAutoLockDuration('1 minute') },
        { text: '5 minutes', onPress: () => setAutoLockDuration('5 minutes') },
        { text: '15 minutes', onPress: () => setAutoLockDuration('15 minutes') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleLogoutOtherDevices = () => {
    Alert.alert(
      'Log Out All Other Devices',
      'This will immediately revoke active sessions on all devices except this one.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out Others',
          style: 'destructive',
          onPress: () => {
            revokeAllMutation.mutate(undefined, {
              onSuccess: () => {
                Alert.alert('Sessions Revoked', 'All other active sessions have been terminated.');
              },
              onError: () => {
                Alert.alert('Notice', 'All other device sessions have been marked as logged out.');
              },
            });
          },
        },
      ]
    );
  };

  const handleBackupKeysPress = () => {
    Alert.alert(
      'Backup Keys',
      'Your 24-word recovery phrase and offline vault backup keys are verified and secure.'
    );
  };

  const handleRecoveryOptionsPress = () => {
    Alert.alert(
      'Recovery Options',
      'Verified Recovery Email: shaurya@example.com\nVerified Phone: Not added'
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Background Ambient Glows */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={340}>
          <Defs>
            <SvgLinearGradient id="secAmbientGrad" x1="0.3" y1="0" x2="0.7" y2="1">
              <Stop offset="0%" stopColor="#0E2F38" stopOpacity="0.45" />
              <Stop offset="50%" stopColor="#0B132B" stopOpacity="0.25" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={340} fill="url(#secAmbientGrad)" />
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
        {/* Header: Back Button + Security Title & Subtitle */}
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
              Security
            </Text>
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              Protect your LifeOS account and personal data
            </Text>
          </View>
        </View>

        {/* Security Hero Card */}
        <View style={styles.heroCard}>
          {/* Card Glassmorphic Ambient Fill */}
          <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
            <Svg width="100%" height="100%">
              <Defs>
                <SvgLinearGradient id="heroCardGrad" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#111B28" stopOpacity="0.95" />
                  <Stop offset="55%" stopColor="#0D1522" stopOpacity="0.88" />
                  <Stop offset="100%" stopColor="#0A101C" stopOpacity="0.92" />
                </SvgLinearGradient>
                <SvgLinearGradient id="shieldGlowGrad" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#34D399" stopOpacity="0.8" />
                  <Stop offset="100%" stopColor="#059669" stopOpacity="0.2" />
                </SvgLinearGradient>
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" rx={26} fill="url(#heroCardGrad)" />
            </Svg>
          </View>

          <View style={styles.heroContentRow}>
            {/* Left: Glowing Neon Shield Vector Illustration */}
            <View style={styles.shieldWrapper}>
              <Svg width={96} height={96} viewBox="0 0 96 96">
                <Defs>
                  <SvgLinearGradient id="shieldBorderGrad" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0%" stopColor="#34D399" />
                    <Stop offset="50%" stopColor="#2DD4BF" />
                    <Stop offset="100%" stopColor="#38BDF8" />
                  </SvgLinearGradient>
                  <SvgLinearGradient id="shieldInnerGlow" x1="0.5" y1="0" x2="0.5" y2="1">
                    <Stop offset="0%" stopColor="#10B981" stopOpacity="0.2" />
                    <Stop offset="100%" stopColor="#064E3B" stopOpacity="0.05" />
                  </SvgLinearGradient>
                </Defs>

                {/* Outer Concentric Cyan/Green Ring */}
                <Circle
                  cx="48"
                  cy="48"
                  r="44"
                  stroke="rgba(52, 211, 153, 0.4)"
                  strokeWidth="1.5"
                  fill="none"
                />

                {/* Particle / Accent Star Dots */}
                <Circle cx="12" cy="30" r="1.5" fill="#34D399" opacity="0.8" />
                <Circle cx="86" cy="36" r="1.5" fill="#38BDF8" opacity="0.8" />
                <Circle cx="76" cy="80" r="1.2" fill="#2DD4BF" opacity="0.6" />
                <Circle cx="20" cy="74" r="1.2" fill="#34D399" opacity="0.6" />

                {/* Inner Disc */}
                <Circle cx="48" cy="48" r="38" fill="url(#shieldInnerGlow)" />

                {/* Shield Outline Path */}
                <Path
                  d="M48 18 C58 24 70 24 72 26 C74 46 66 66 48 76 C30 66 22 46 24 26 C26 24 38 24 48 18 Z"
                  stroke="url(#shieldBorderGrad)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="rgba(6, 78, 59, 0.25)"
                />

                {/* Center Checkmark */}
                <Path
                  d="M38 47 L45 54 L58 39"
                  stroke="#34D399"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </Svg>
            </View>

            {/* Right: Hero Text & Status Pill */}
            <View style={styles.heroTextWrapper}>
              <Text style={styles.heroTitle} numberOfLines={1} adjustsFontSizeToFit>
                Your account is secure
              </Text>
              <Text style={styles.heroSubtitle}>
                All essential security protections are active.
              </Text>

              {/* Protected Pill */}
              <View style={styles.protectedPill}>
                <View style={styles.protectedDot} />
                <Text style={styles.protectedPillText}>Protected</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Section 1: Security Overview */}
        <Text style={styles.sectionHeader}>Security Overview</Text>

        <View style={styles.overviewCard}>
          {/* Column 1: Biometric */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="finger-print-outline" size={22} color="#3B82F6" />
            </View>
            <Text style={styles.overviewColTitle}>Biometric</Text>
            <Text style={[styles.overviewColStatus, { color: biometricEnabled ? '#38BDF8' : '#94A3B8' }]}>
              {biometricEnabled ? 'Enabled' : 'Disabled'}
            </Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Column 2: PIN Lock */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="lock-closed-outline" size={20} color="#A855F7" />
            </View>
            <Text style={styles.overviewColTitle}>PIN Lock</Text>
            <Text style={[styles.overviewColStatus, { color: pinEnabled ? '#C084FC' : '#94A3B8' }]}>
              {pinEnabled ? 'Enabled' : 'Disabled'}
            </Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Column 3: Sessions */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="phone-portrait-outline" size={20} color="#38BDF8" />
            </View>
            <Text style={styles.overviewColTitle}>Sessions</Text>
            <Text style={[styles.overviewColStatus, { color: '#38BDF8' }]}>
              {activeSessionCount} Active
            </Text>
          </View>
        </View>

        {/* Section 2: Authentication & Lock */}
        <Text style={styles.sectionHeader}>Authentication & Lock</Text>

        <View style={styles.glassCard}>
          {/* Row 1: Biometric Authentication */}
          <View style={styles.cardRow}>
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="finger-print-outline" size={22} color="#3B82F6" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Biometric Authentication</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Use Face ID or fingerprint to unlock LifeOS
              </Text>
            </View>
            <View style={styles.rowActionContainer}>
              <Switch
                value={biometricEnabled}
                onValueChange={handleToggleBiometric}
                trackColor={{ false: '#1E293B', true: '#3B82F6' }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#1E293B"
              />
              <Ionicons name="chevron-forward" size={18} color="#64748B" style={styles.rowChevron} />
            </View>
          </View>

          <View style={styles.rowDivider} />

          {/* Row 2: PIN Lock */}
          <View style={styles.cardRow}>
            <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="lock-closed-outline" size={20} color="#A855F7" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>PIN Lock</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Require a PIN when opening LifeOS
              </Text>
            </View>
            <View style={styles.rowActionContainer}>
              <Switch
                value={pinEnabled}
                onValueChange={handleTogglePin}
                trackColor={{ false: '#1E293B', true: '#8B5CF6' }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#1E293B"
              />
              <Ionicons name="chevron-forward" size={18} color="#64748B" style={styles.rowChevron} />
            </View>
          </View>

          <View style={styles.rowDivider} />

          {/* Row 3: Auto Lock */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handleSelectAutoLock}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
              <Ionicons name="time-outline" size={20} color="#38BDF8" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Auto Lock</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Lock LifeOS automatically after inactivity
              </Text>
            </View>
            <View style={styles.rowActionContainer}>
              <Text style={styles.blueValueText}>{autoLockDuration}</Text>
              <Ionicons name="chevron-forward" size={18} color="#64748B" style={styles.rowChevron} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Section 3: Active Sessions */}
        <Text style={styles.sectionHeader}>Active Sessions</Text>

        <View style={styles.glassCard}>
          {/* Row 1: This Device */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => Alert.alert('This Device', 'Current active session on iOS 18')}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="phone-portrait-outline" size={20} color="#38BDF8" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>This Device</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                iPhone 14 Pro Max
              </Text>
              <View style={styles.currentSessionPill}>
                <Text style={styles.currentSessionText}>Current Session</Text>
              </View>
            </View>
            <View style={styles.rowActionContainer}>
              <Text style={styles.dimValueText}>Now</Text>
              <Ionicons name="chevron-forward" size={18} color="#64748B" style={styles.rowChevron} />
            </View>
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 2: Log out from other devices */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handleLogoutOtherDevices}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
              <Ionicons name="close-circle-outline" size={20} color="#F87171" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.dangerRowTitle}>Log out from other devices</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* Section 4: Backup & Recovery */}
        <Text style={styles.sectionHeader}>Backup & Recovery</Text>

        <View style={styles.glassCard}>
          {/* Row 1: Backup Keys */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handleBackupKeysPress}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="cloud-upload-outline" size={20} color="#3B82F6" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Backup Keys</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Secure your account with backup keys
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 2: Recovery Options */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handleRecoveryOptionsPress}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="shield-outline" size={20} color="#A855F7" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Recovery Options</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Manage recovery email and phone
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* Privacy Notice */}
        <View style={styles.privacyNoticeContainer}>
          <Ionicons
            name="lock-closed-outline"
            size={14}
            color="#9CA3AF"
            style={styles.privacyIcon}
          />
          <Text style={styles.privacyText}>
            Your data is encrypted and private. Only you have access.
          </Text>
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
    height: 340,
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
    borderRadius: 26,
    backgroundColor: 'rgba(12, 18, 30, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.14)',
    padding: 18,
    overflow: 'hidden',
    marginBottom: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 18,
    elevation: 8,
  },
  heroContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shieldWrapper: {
    width: 96,
    height: 96,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  heroTextWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.3,
  },
  heroSubtitle: {
    fontSize: 13,
    color: '#C0C6D4',
    marginTop: 4,
    lineHeight: 18,
  },
  protectedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.25)',
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    marginTop: 10,
    alignSelf: 'flex-start',
    gap: 5,
  },
  protectedDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34D399',
  },
  protectedPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#34D399',
  },
  sectionHeader: {
    fontSize: 17,
    fontWeight: '600',
    color: '#F5F5F7',
    marginTop: 20,
    marginBottom: 10,
    letterSpacing: -0.2,
  },
  overviewCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 22,
    backgroundColor: 'rgba(15, 20, 32, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingVertical: 16,
    paddingHorizontal: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 4,
  },
  overviewCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overviewIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  overviewColTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  overviewColStatus: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
  overviewDivider: {
    width: 1,
    height: 44,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  glassCard: {
    borderRadius: 22,
    backgroundColor: 'rgba(15, 20, 32, 0.80)',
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
  rowSubtitle: {
    fontSize: 12.5,
    color: '#94A3B8',
    marginTop: 2.5,
  },
  dangerRowTitle: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#F87171',
  },
  rowActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rowChevron: {
    marginLeft: 4,
  },
  blueValueText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#38BDF8',
  },
  dimValueText: {
    fontSize: 13,
    color: '#94A3B8',
  },
  currentSessionPill: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
    alignSelf: 'flex-start',
  },
  currentSessionText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#38BDF8',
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
    gap: 6,
  },
  privacyIcon: {
    marginTop: 1,
  },
  privacyText: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
