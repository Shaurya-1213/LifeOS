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
} from 'react-native-svg';

import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useWorkspaceMembers } from '../api/hooks';

export function WorkspaceMembersScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  const { activeWorkspaceId, availableWorkspaces } = useActiveWorkspaceStore();
  const { data: membersData } = useWorkspaceMembers(activeWorkspaceId);

  const currentWorkspace =
    availableWorkspaces.find((w) => w.id === activeWorkspaceId) ||
    availableWorkspaces[0] || {
      id: 'default',
      name: 'Personal Workspace',
      type: 'Personal',
      role: 'OWNER',
    };

  const membersList = membersData?.data || [];
  const totalMemberCount = activeWorkspaceId === 'default' ? 1 : Math.max(1, membersList.length);
  const activeMemberCount = totalMemberCount;

  // Current user info
  const userName = 'Shaurya';
  const userEmail = 'shaurya@example.com';
  const userRole = currentWorkspace.role || 'Owner';
  const avatarUrl = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop';

  // Pending invitations data
  const [pendingInvitations, setPendingInvitations] = useState([
    {
      id: 'inv_1',
      name: 'Aditya Singh',
      email: 'aditya@example.com',
      time: 'Invited 2h ago',
      initials: 'AS',
      status: 'Pending',
    },
  ]);

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      try {
        navigation.navigate('WorkspaceSettingsScreen');
      } catch {
        // Fallback
      }
    }
  };

  const handleInviteMember = () => {
    Alert.prompt
      ? Alert.prompt(
          'Invite Member',
          'Enter email address to send workspace invitation:',
          (email) => {
            if (email && email.trim()) {
              Alert.alert('Invitation Sent', `Invitation sent to ${email.trim()}.`);
            }
          }
        )
      : Alert.alert('Invite Member', 'Enter email address in the web console or API.');
  };

  const handleMemberMoreOptions = () => {
    Alert.alert(
      `${userName} (${userRole})`,
      'Manage workspace privileges and role assignment',
      [
        { text: 'View Permissions', onPress: () => {} },
        { text: 'Transfer Ownership', onPress: () => {} },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handlePendingInvitationPress = (inv: typeof pendingInvitations[0]) => {
    Alert.alert(
      inv.name,
      `Status: ${inv.status}\nEmail: ${inv.email}\n${inv.time}`,
      [
        { text: 'Resend Invitation', onPress: () => Alert.alert('Resent', 'Invitation resent successfully.') },
        {
          text: 'Revoke Invitation',
          style: 'destructive',
          onPress: () => {
            setPendingInvitations((prev) => prev.filter((i) => i.id !== inv.id));
            Alert.alert('Revoked', 'Invitation has been revoked.');
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={340}>
          <Defs>
            <SvgLinearGradient id="membersAmbientGrad" x1="0.3" y1="0" x2="0.7" y2="1">
              <Stop offset="0%" stopColor="#0E2F48" stopOpacity="0.45" />
              <Stop offset="50%" stopColor="#0B132B" stopOpacity="0.25" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={340} fill="url(#membersAmbientGrad)" />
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
        {/* Header: Back Button + Title & Subtitle */}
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
              Workspace Members
            </Text>
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              Manage members and workspace access
            </Text>
          </View>
        </View>

        {/* Workspace Hero Card */}
        <View style={styles.heroCard}>
          {/* Card Ambient Glass Fill */}
          <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
            <Svg width="100%" height="100%">
              <Defs>
                <SvgLinearGradient id="wsHeroCardGrad" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#0E2038" stopOpacity="0.95" />
                  <Stop offset="55%" stopColor="#0A1629" stopOpacity="0.88" />
                  <Stop offset="100%" stopColor="#07101E" stopOpacity="0.92" />
                </SvgLinearGradient>
                <SvgLinearGradient id="starFieldGlow2" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#2563EB" stopOpacity="0.1" />
                  <Stop offset="100%" stopColor="#1E40AF" stopOpacity="0.25" />
                </SvgLinearGradient>
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" rx={24} fill="url(#wsHeroCardGrad)" />
              <Rect x="0" y="0" width="100%" height="100%" rx={24} fill="url(#starFieldGlow2)" />
            </Svg>
          </View>

          <View style={styles.heroContentRow}>
            {/* Left: Glowing Neon People Vector Illustration */}
            <View style={styles.peopleWrapper}>
              <Svg width={96} height={96} viewBox="0 0 96 96">
                <Defs>
                  <SvgLinearGradient id="peopleRingGrad" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0%" stopColor="#60A5FA" />
                    <Stop offset="50%" stopColor="#3B82F6" />
                    <Stop offset="100%" stopColor="#1D4ED8" />
                  </SvgLinearGradient>
                  <SvgLinearGradient id="peopleDisc" x1="0.5" y1="0" x2="0.5" y2="1">
                    <Stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.5" />
                    <Stop offset="100%" stopColor="#0F172A" stopOpacity="0.2" />
                  </SvgLinearGradient>
                </Defs>

                {/* Outer Concentric Blue Glowing Ring */}
                <Circle
                  cx="48"
                  cy="48"
                  r="44"
                  stroke="url(#peopleRingGrad)"
                  strokeWidth="2"
                  fill="none"
                />

                {/* Star Particles */}
                <Circle cx="84" cy="26" r="1.5" fill="#93C5FD" opacity="0.8" />
                <Circle cx="14" cy="70" r="1.2" fill="#60A5FA" opacity="0.7" />
                <Circle cx="88" cy="72" r="1.2" fill="#3B82F6" opacity="0.6" />

                {/* Inner Disc */}
                <Circle cx="48" cy="48" r="38" fill="url(#peopleDisc)" />

                {/* Group People Silhouette Vector */}
                <Circle cx="48" cy="38" r="7" stroke="#60A5FA" strokeWidth="2.2" fill="none" />
                <Path
                  d="M36 58 C36 51 41 48 48 48 C55 48 60 51 60 58"
                  stroke="#60A5FA"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  fill="none"
                />

                <Circle cx="34" cy="42" r="5" stroke="#3B82F6" strokeWidth="1.8" fill="none" opacity="0.8" />
                <Path
                  d="M26 60 C26 55 29 53 34 53"
                  stroke="#3B82F6"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.8"
                />

                <Circle cx="62" cy="42" r="5" stroke="#3B82F6" strokeWidth="1.8" fill="none" opacity="0.8" />
                <Path
                  d="M62 53 C67 53 70 55 70 60"
                  stroke="#3B82F6"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.8"
                />
              </Svg>
            </View>

            {/* Right: Workspace Details & Active Badge */}
            <View style={styles.heroTextWrapper}>
              <Text style={styles.heroTitle} numberOfLines={1} adjustsFontSizeToFit>
                {currentWorkspace.name}
              </Text>
              <Text style={styles.heroType} numberOfLines={1}>
                {currentWorkspace.type || 'Personal'}
              </Text>

              {/* Active Workspace Badge Pill */}
              <View style={styles.activeBadgePill}>
                <View style={styles.activeDot} />
                <Text style={styles.activeBadgeText}>Active Workspace</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Section 1: Members Statistics Card */}
        <Text style={styles.sectionHeader}>Members</Text>

        <View style={styles.statsCard}>
          {/* Column 1: Total Members */}
          <View style={styles.statsCol}>
            <View style={[styles.statsIconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="people" size={20} color="#3B82F6" />
            </View>
            <Text style={styles.statsValue}>{totalMemberCount}</Text>
            <Text style={styles.statsLabel}>Total Members</Text>
          </View>

          <View style={styles.statsDivider} />

          {/* Column 2: Active */}
          <View style={styles.statsCol}>
            <View style={[styles.statsIconBox, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
              <Ionicons name="person" size={20} color="#34D399" />
            </View>
            <Text style={styles.statsValue}>{activeMemberCount}</Text>
            <Text style={styles.statsLabel}>Active</Text>
          </View>
        </View>

        {/* Section 2: Workspace Members (Main Member Card & CTA) */}
        <Text style={styles.sectionHeader}>Workspace Members</Text>

        <View style={styles.glassCard}>
          {/* Current Member Row */}
          <View style={styles.memberRow}>
            {/* Avatar */}
            <View style={styles.avatarWrapper}>
              {avatarUrl ? (
                <Image source={{ uri: avatarUrl }} style={styles.avatarImage} resizeMode="cover" />
              ) : (
                <View style={styles.avatarFallback}>
                  <Text style={styles.avatarInitials}>
                    {userName.slice(0, 2).toUpperCase()}
                  </Text>
                </View>
              )}
            </View>

            {/* Member Info */}
            <View style={styles.memberInfoWrapper}>
              <Text style={styles.memberName} numberOfLines={1}>
                {userName}
              </Text>
              <Text style={styles.memberEmail} numberOfLines={1}>
                {userEmail}
              </Text>

              {/* Role & Status Badge Pills */}
              <View style={styles.badgeRow}>
                <View style={styles.ownerBadge}>
                  <Text style={styles.ownerBadgeText}>{userRole}</Text>
                </View>
                <View style={styles.activePill}>
                  <View style={styles.activePillDot} />
                  <Text style={styles.activePillText}>Active</Text>
                </View>
              </View>
            </View>

            {/* More Menu Button */}
            <TouchableOpacity
              style={styles.moreButton}
              onPress={handleMemberMoreOptions}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Member options"
            >
              <Ionicons name="ellipsis-horizontal" size={18} color="#A7ADBD" />
            </TouchableOpacity>
          </View>

          <View style={styles.rowDivider} />

          {/* Invite Member CTA Button */}
          <TouchableOpacity
            style={styles.inviteCTAButton}
            onPress={handleInviteMember}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Invite Member"
          >
            {/* Button Gradient Fill */}
            <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
              <Svg width="100%" height="100%">
                <Defs>
                  <SvgLinearGradient id="inviteBtnGrad" x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0%" stopColor="#2563EB" />
                    <Stop offset="50%" stopColor="#4F46E5" />
                    <Stop offset="100%" stopColor="#7C3AED" />
                  </SvgLinearGradient>
                </Defs>
                <Rect x="0" y="0" width="100%" height="100%" rx={14} fill="url(#inviteBtnGrad)" />
              </Svg>
            </View>

            <View style={styles.inviteButtonContent}>
              <Ionicons name="add" size={18} color="#FFFFFF" />
              <Text style={styles.inviteButtonText}>Invite Member</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Section 3: Pending Invitations */}
        <Text style={styles.sectionHeader}>Pending Invitations</Text>

        {pendingInvitations.length > 0 ? (
          <View style={styles.glassCard}>
            {pendingInvitations.map((inv, index) => (
              <React.Fragment key={inv.id}>
                {index > 0 && <View style={styles.rowDivider} />}
                <TouchableOpacity
                  style={styles.pendingRow}
                  onPress={() => handlePendingInvitationPress(inv)}
                  activeOpacity={0.7}
                >
                  {/* Purple Initials Avatar */}
                  <View style={styles.pendingAvatar}>
                    <Text style={styles.pendingAvatarText}>{inv.initials}</Text>
                  </View>

                  {/* Info */}
                  <View style={styles.pendingInfoWrapper}>
                    <Text style={styles.pendingName} numberOfLines={1}>
                      {inv.name}
                    </Text>
                    <Text style={styles.pendingEmail} numberOfLines={1}>
                      {inv.email}
                    </Text>
                    <Text style={styles.pendingTime}>{inv.time}</Text>
                  </View>

                  {/* Status & Chevron */}
                  <View style={styles.pendingActionWrapper}>
                    <View style={styles.pendingPill}>
                      <Text style={styles.pendingPillText}>{inv.status}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color="#64748B" style={{ marginLeft: 6 }} />
                  </View>
                </TouchableOpacity>
              </React.Fragment>
            ))}
          </View>
        ) : null}

        {/* Empty State Card */}
        <View style={styles.emptyStateCard}>
          <View style={styles.emptyIconBox}>
            <Ionicons name="mail-outline" size={28} color="#60A5FA" />
          </View>
          <Text style={styles.emptyHeading}>No more pending invitations</Text>
          <Text style={styles.emptyDesc}>
            Invite new members to collaborate in this workspace.
          </Text>
          <TouchableOpacity
            style={styles.emptyCTAButton}
            onPress={handleInviteMember}
            activeOpacity={0.8}
          >
            <Text style={styles.emptyCTAText}>Invite Member</Text>
          </TouchableOpacity>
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
    fontSize: screenWidth < 375 ? 26 : 30,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#A7ADBD',
    marginTop: 3,
    letterSpacing: -0.1,
  },
  heroCard: {
    borderRadius: 24,
    backgroundColor: 'rgba(8, 16, 30, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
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
  peopleWrapper: {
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
    color: '#F5F7FF',
    letterSpacing: -0.3,
  },
  heroType: {
    fontSize: 13.5,
    color: '#A7ADBD',
    marginTop: 2,
  },
  activeBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.25)',
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 3.5,
    marginTop: 8,
    alignSelf: 'flex-start',
    gap: 5,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#34D399',
  },
  activeBadgeText: {
    fontSize: 11.5,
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
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 22,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingVertical: 16,
    paddingHorizontal: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 4,
  },
  statsCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  statsValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  statsLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#A7ADBD',
    marginTop: 2,
  },
  statsDivider: {
    width: 1,
    height: 52,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
  },
  glassCard: {
    borderRadius: 22,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 4,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrapper: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 2,
    borderColor: '#6366F1',
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginRight: 14,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 29,
  },
  avatarFallback: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E1B4B',
  },
  avatarInitials: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  memberInfoWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  memberName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#F5F7FF',
    letterSpacing: -0.2,
  },
  memberEmail: {
    fontSize: 13,
    color: '#A7ADBD',
    marginTop: 2,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 6,
  },
  ownerBadge: {
    backgroundColor: 'rgba(37, 99, 235, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  ownerBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#60A5FA',
  },
  activePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(52, 211, 153, 0.15)',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 2,
    gap: 4,
  },
  activePillDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#34D399',
  },
  activePillText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#34D399',
  },
  moreButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  rowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
    marginVertical: 14,
  },
  inviteCTAButton: {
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
  inviteButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  inviteButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.1,
  },
  pendingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  pendingAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#581C87',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  pendingAvatarText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#E9D5FF',
  },
  pendingInfoWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  pendingName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  pendingEmail: {
    fontSize: 12.5,
    color: '#A7ADBD',
    marginTop: 1,
  },
  pendingTime: {
    fontSize: 11.5,
    color: '#64748B',
    marginTop: 2,
  },
  pendingActionWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pendingPill: {
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  pendingPillText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#C084FC',
  },
  emptyStateCard: {
    borderRadius: 22,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 24,
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 4,
  },
  emptyIconBox: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: 'rgba(59, 130, 246, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  emptyHeading: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F5F7FF',
    marginTop: 10,
  },
  emptyDesc: {
    fontSize: 13,
    color: '#A7ADBD',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 18,
    maxWidth: 260,
  },
  emptyCTAButton: {
    marginTop: 16,
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: 'rgba(37, 99, 235, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  emptyCTAText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#60A5FA',
  },
});
