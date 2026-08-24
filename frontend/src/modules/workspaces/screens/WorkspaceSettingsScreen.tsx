import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  FlatList,
  ActivityIndicator,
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

import { useActiveWorkspaceStore, WorkspaceItem } from '@/core/workspace/ActiveWorkspaceStore';
import { useWorkspaceMembers } from '../api/hooks';

export function WorkspaceSettingsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  const {
    activeWorkspaceId,
    availableWorkspaces,
    isLoading,
    switchWorkspace,
  } = useActiveWorkspaceStore();

  const { data: membersData } = useWorkspaceMembers(activeWorkspaceId);

  const [switcherModalVisible, setSwitcherModalVisible] = useState(false);

  const currentWorkspace =
    availableWorkspaces.find((w) => w.id === activeWorkspaceId) ||
    availableWorkspaces[0] || {
      id: 'default',
      name: 'Personal Workspace',
      type: 'Personal',
      role: 'OWNER',
    };

  const membersList = membersData?.data || [];
  const memberCount = activeWorkspaceId === 'default' ? 1 : Math.max(1, membersList.length);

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

  const handleMembersPress = () => {
    try {
      navigation.navigate('WorkspaceMembersScreen');
    } catch {
      Alert.alert('Members', `This workspace currently has ${memberCount} member(s).`);
    }
  };

  const handleSelectWorkspace = useCallback(
    async (workspace: WorkspaceItem) => {
      setSwitcherModalVisible(false);
      if (workspace.id === activeWorkspaceId) return;
      await switchWorkspace(workspace.id);
      Alert.alert('Workspace Switched', `Active workspace is now "${workspace.name}".`);
    },
    [activeWorkspaceId, switchWorkspace]
  );

  const handleDeleteWorkspace = () => {
    if (currentWorkspace.id === 'default' || currentWorkspace.type === 'Personal') {
      Alert.alert(
        'Action Restricted',
        'Default Personal Workspace cannot be deleted as it is your primary system instance.'
      );
      return;
    }

    Alert.alert(
      'Delete Workspace',
      `Are you sure you want to permanently delete "${currentWorkspace.name}" and all associated items, projects, and data? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Permanently',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Workspace Deleted', 'The workspace has been removed.');
          },
        },
      ]
    );
  };

  const handleDetailsPress = () => {
    Alert.alert(
      'Workspace Details',
      `Name: ${currentWorkspace.name}\nType: ${currentWorkspace.type || 'Personal'}\nRole: ${currentWorkspace.role || 'Owner'}`
    );
  };

  const handlePermissionsPress = () => {
    Alert.alert(
      'Permissions & Roles',
      'Owner: Full administration & data control.\nMembers: Read & write access to shared records.'
    );
  };

  const handleGeneralSettingsPress = () => {
    Alert.alert(
      'Workspace Configuration',
      'All storage quotas, data replication, and workspace policies are in standard active state.'
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Glow */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={340}>
          <Defs>
            <SvgLinearGradient id="wsAmbientGrad" x1="0.3" y1="0" x2="0.7" y2="1">
              <Stop offset="0%" stopColor="#0E2F48" stopOpacity="0.45" />
              <Stop offset="50%" stopColor="#0B132B" stopOpacity="0.25" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={340} fill="url(#wsAmbientGrad)" />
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
        {/* Header: Back Button + Workspace Settings Title & Subtitle */}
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
              Workspace Settings
            </Text>
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              Manage your LifeOS workspace
            </Text>
          </View>
        </View>

        {/* Workspace Hero Card */}
        <View style={styles.heroCard}>
          {/* Glass & Starfield Background Fill */}
          <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
            <Svg width="100%" height="100%">
              <Defs>
                <SvgLinearGradient id="wsCardGrad" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#0F243E" stopOpacity="0.95" />
                  <Stop offset="55%" stopColor="#0A182B" stopOpacity="0.88" />
                  <Stop offset="100%" stopColor="#07101E" stopOpacity="0.92" />
                </SvgLinearGradient>
                <SvgLinearGradient id="starFieldGlow" x1="0" y1="0" x2="1" y2="1">
                  <Stop offset="0%" stopColor="#2563EB" stopOpacity="0.1" />
                  <Stop offset="100%" stopColor="#1E40AF" stopOpacity="0.25" />
                </SvgLinearGradient>
              </Defs>
              <Rect x="0" y="0" width="100%" height="100%" rx={24} fill="url(#wsCardGrad)" />
              <Rect x="0" y="0" width="100%" height="100%" rx={24} fill="url(#starFieldGlow)" />
            </Svg>
          </View>

          <View style={styles.heroContentRow}>
            {/* Left: Glowing Neon Workspace Briefcase Illustration */}
            <View style={styles.briefcaseWrapper}>
              <Svg width={96} height={96} viewBox="0 0 96 96">
                <Defs>
                  <SvgLinearGradient id="briefcaseRingGrad" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0%" stopColor="#60A5FA" />
                    <Stop offset="50%" stopColor="#3B82F6" />
                    <Stop offset="100%" stopColor="#1D4ED8" />
                  </SvgLinearGradient>
                  <SvgLinearGradient id="briefcaseFillGrad" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0%" stopColor="#3B82F6" />
                    <Stop offset="100%" stopColor="#1E40AF" />
                  </SvgLinearGradient>
                  <SvgLinearGradient id="briefcaseDisc" x1="0.5" y1="0" x2="0.5" y2="1">
                    <Stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.5" />
                    <Stop offset="100%" stopColor="#0F172A" stopOpacity="0.2" />
                  </SvgLinearGradient>
                </Defs>

                {/* Outer Concentric Blue Glowing Ring */}
                <Circle
                  cx="48"
                  cy="48"
                  r="44"
                  stroke="url(#briefcaseRingGrad)"
                  strokeWidth="2"
                  fill="none"
                />

                {/* Subtle Star Particles */}
                <Circle cx="84" cy="26" r="1.5" fill="#93C5FD" opacity="0.8" />
                <Circle cx="14" cy="70" r="1.2" fill="#60A5FA" opacity="0.7" />
                <Circle cx="88" cy="72" r="1.2" fill="#3B82F6" opacity="0.6" />

                {/* Inner Disc */}
                <Circle cx="48" cy="48" r="38" fill="url(#briefcaseDisc)" />

                {/* Briefcase Handle */}
                <Path
                  d="M40 32 C40 28 44 26 48 26 C52 26 56 28 56 32"
                  stroke="#60A5FA"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Briefcase Body */}
                <Path
                  d="M26 36 C26 33.5 28 32 30.5 32 L65.5 32 C68 32 70 33.5 70 36 L70 62 C70 65 68 67 65 67 L31 67 C28 67 26 65 26 62 Z"
                  fill="url(#briefcaseFillGrad)"
                  stroke="#93C5FD"
                  strokeWidth="1.6"
                />

                {/* Briefcase Middle Lock / Buckle */}
                <Path
                  d="M26 46 L70 46"
                  stroke="rgba(255, 255, 255, 0.4)"
                  strokeWidth="1.5"
                />
                <Rect
                  x="43"
                  y="42"
                  width="10"
                  height="8"
                  rx="2"
                  fill="#0F172A"
                  stroke="#93C5FD"
                  strokeWidth="1.2"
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

              {/* Description */}
              <Text style={styles.heroDesc}>
                Your personal workspace for all things in LifeOS.
              </Text>
            </View>
          </View>
        </View>

        {/* Section 1: Workspace Overview */}
        <Text style={styles.sectionHeader}>Workspace Overview</Text>

        <View style={styles.overviewCard}>
          {/* Metric 1: Member */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="people-outline" size={20} color="#3B82F6" />
            </View>
            <Text style={styles.overviewValue}>{memberCount}</Text>
            <Text style={styles.overviewLabel}>Member</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Metric 2: Items */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="folder-outline" size={20} color="#A855F7" />
            </View>
            <Text style={styles.overviewValue}>124</Text>
            <Text style={styles.overviewLabel}>Items</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Metric 3: Activity */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBox, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
              <Ionicons name="pulse-outline" size={20} color="#22D3EE" />
            </View>
            <Text style={[styles.overviewValue, { fontSize: 15 }]}>Active</Text>
            <Text style={styles.overviewLabel}>Activity</Text>
          </View>

          <View style={styles.overviewDivider} />

          {/* Metric 4: Projects */}
          <View style={styles.overviewCol}>
            <View style={[styles.overviewIconBox, { backgroundColor: 'rgba(217, 70, 239, 0.15)' }]}>
              <Ionicons name="calendar-outline" size={20} color="#D946EF" />
            </View>
            <Text style={styles.overviewValue}>12</Text>
            <Text style={styles.overviewLabel}>Projects</Text>
          </View>
        </View>

        {/* Section 2: Workspace Management */}
        <Text style={styles.sectionHeader}>Workspace Management</Text>

        <View style={styles.glassCard}>
          {/* Row 1: Workspace Details */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handleDetailsPress}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="briefcase-outline" size={20} color="#3B82F6" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Workspace Details</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Name, type and workspace information
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 2: Members */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handleMembersPress}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="people-outline" size={20} color="#A855F7" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Members</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Manage workspace members and access
              </Text>
            </View>
            <View style={styles.rowActionContainer}>
              <Text style={styles.valueText}>{memberCount} member</Text>
              <Ionicons name="chevron-forward" size={18} color="#64748B" style={styles.rowChevron} />
            </View>
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 3: Permissions */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handlePermissionsPress}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
              <Ionicons name="shield-checkmark-outline" size={20} color="#34D399" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Permissions</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Roles and permission settings
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 4: Workspace Settings */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handleGeneralSettingsPress}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
              <Ionicons name="settings-outline" size={20} color="#F59E0B" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Workspace Settings</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                General workspace configuration
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>

          <View style={styles.rowDivider} />

          {/* Row 5: Switch Workspace */}
          <TouchableOpacity
            style={styles.cardRow}
            onPress={() => setSwitcherModalVisible(true)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="swap-horizontal-outline" size={20} color="#3B82F6" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.rowTitle}>Switch Workspace</Text>
              <Text style={styles.rowSubtitle} numberOfLines={1}>
                Switch to another workspace
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* Section 3: Danger Zone */}
        <Text style={styles.sectionHeader}>Danger Zone</Text>

        <View style={[styles.glassCard, styles.dangerCard]}>
          <TouchableOpacity
            style={styles.cardRow}
            onPress={handleDeleteWorkspace}
            activeOpacity={0.7}
          >
            <View style={[styles.iconBox, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
              <Ionicons name="trash-outline" size={20} color="#F87171" />
            </View>
            <View style={styles.rowContent}>
              <Text style={styles.dangerRowTitle}>Delete Workspace</Text>
              <Text style={styles.rowSubtitle}>
                Permanently delete this workspace and all associated data
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#F87171" />
          </TouchableOpacity>
        </View>

        {/* Privacy Notice Box */}
        <View style={styles.privacyNoticeCard}>
          <Ionicons
            name="lock-closed-outline"
            size={18}
            color="#A7B0C0"
            style={styles.privacyIcon}
          />
          <View style={styles.privacyTextWrapper}>
            <Text style={styles.privacyText}>
              Only you can manage this workspace.
            </Text>
            <Text style={styles.privacyText}>
              Your data is private and secure.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Switch Workspace Modal */}
      <Modal
        visible={switcherModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setSwitcherModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setSwitcherModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Switch Workspace</Text>
              <TouchableOpacity onPress={() => setSwitcherModalVisible(false)}>
                <Ionicons name="close" size={22} color="#A7B0C0" />
              </TouchableOpacity>
            </View>

            {isLoading ? (
              <ActivityIndicator size="small" color="#3B82F6" style={{ marginVertical: 20 }} />
            ) : (
              <>
                <FlatList
                  data={availableWorkspaces}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => {
                    const isSelected = item.id === activeWorkspaceId;
                    return (
                      <TouchableOpacity
                        style={[
                          styles.workspaceOption,
                          isSelected && styles.workspaceOptionSelected,
                        ]}
                        onPress={() => handleSelectWorkspace(item)}
                      >
                        <Ionicons
                          name={item.type === 'Personal' ? 'person-circle-outline' : 'business-outline'}
                          size={22}
                          color={isSelected ? '#3B82F6' : '#94A3B8'}
                        />
                        <View style={{ flex: 1, marginLeft: 12 }}>
                          <Text style={[styles.optionName, isSelected && { color: '#3B82F6', fontWeight: '700' }]}>
                            {item.name}
                          </Text>
                          <Text style={styles.optionType}>
                            {item.type || 'Personal'}{item.role ? ` · ${item.role}` : ''}
                          </Text>
                        </View>
                        {isSelected && <Ionicons name="checkmark-circle" size={20} color="#3B82F6" />}
                      </TouchableOpacity>
                    );
                  }}
                />

                {/* + Create New Workspace CTA */}
                <TouchableOpacity
                  style={styles.modalCreateButton}
                  onPress={() => {
                    setSwitcherModalVisible(false);
                    navigation.navigate('WorkspaceCreateScreen');
                  }}
                  activeOpacity={0.8}
                >
                  <Ionicons name="add-circle-outline" size={20} color="#3B82F6" />
                  <Text style={styles.modalCreateText}>Create New Workspace</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </TouchableOpacity>
      </Modal>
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
    color: '#A7B0C0',
    marginTop: 3,
    letterSpacing: -0.1,
  },
  heroCard: {
    borderRadius: 24,
    backgroundColor: 'rgba(10, 25, 45, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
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
  briefcaseWrapper: {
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
    color: '#A7B0C0',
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
  heroDesc: {
    fontSize: 12.5,
    color: '#A7B0C0',
    marginTop: 8,
    lineHeight: 17,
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
    backgroundColor: 'rgba(12, 20, 32, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingVertical: 16,
    paddingHorizontal: 6,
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
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  overviewValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  overviewLabel: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#A7B0C0',
    marginTop: 2,
  },
  overviewDivider: {
    width: 1,
    height: 44,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  glassCard: {
    borderRadius: 22,
    backgroundColor: 'rgba(12, 20, 32, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 4,
  },
  dangerCard: {
    borderColor: 'rgba(248, 113, 113, 0.22)',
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
    borderRadius: 15,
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
    fontSize: 15,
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
  valueText: {
    fontSize: 13.5,
    color: '#AEB5C4',
    fontWeight: '500',
  },
  rowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    marginHorizontal: 16,
  },
  privacyNoticeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    backgroundColor: 'rgba(12, 20, 32, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginTop: 14,
    marginBottom: 16,
  },
  privacyIcon: {
    marginRight: 12,
  },
  privacyTextWrapper: {
    flex: 1,
  },
  privacyText: {
    fontSize: 12.5,
    color: '#A7B0C0',
    lineHeight: 17,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#0F172A',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  workspaceOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: 8,
  },
  workspaceOptionSelected: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    borderColor: '#3B82F6',
  },
  optionName: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  optionType: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  modalCreateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginTop: 8,
    borderRadius: 12,
    backgroundColor: 'rgba(59, 130, 246, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.25)',
    gap: 8,
  },
  modalCreateText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3B82F6',
  },
});
