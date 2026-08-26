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
  Modal,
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

import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

// Reference image for Toyota Camry matching UI-26 through UI-34
const CAMRY_IMAGE =
  'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&auto=format&fit=crop&q=80';

export interface IClaimRecord {
  id: string;
  type: string;
  claimNumber: string;
  date: string;
  location: string;
  provider: string;
  amount: number;
  amountFormatted: string;
  status: 'Under Review' | 'Settled' | 'Approved' | 'Rejected';
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  badgeBg: string;
  badgeBorder: string;
}

const INITIAL_CLAIMS: IClaimRecord[] = [
  {
    id: 'clm_1',
    type: 'Minor Accident',
    claimNumber: 'CLM-2025-082',
    date: 'Jun 22, 2025',
    location: 'City Road',
    provider: 'Toyota Insurance',
    amount: 8500,
    amountFormatted: '₹8,500',
    status: 'Under Review',
    icon: 'car-sport',
    iconColor: '#EF4444',
    badgeBg: 'rgba(239, 68, 68, 0.15)',
    badgeBorder: 'rgba(239, 68, 68, 0.30)',
  },
  {
    id: 'clm_2',
    type: 'Windshield Damage',
    claimNumber: 'CLM-2025-034',
    date: 'Mar 14, 2025',
    location: 'Highway 48',
    provider: 'Toyota Insurance',
    amount: 4200,
    amountFormatted: '₹4,200',
    status: 'Settled',
    icon: 'shield-outline',
    iconColor: '#22D3EE',
    badgeBg: 'rgba(34, 211, 238, 0.15)',
    badgeBorder: 'rgba(34, 211, 238, 0.30)',
  },
  {
    id: 'clm_3',
    type: 'Parking Damage',
    claimNumber: 'CLM-2024-118',
    date: 'Nov 08, 2024',
    location: 'Mall Parking',
    provider: 'Toyota Insurance',
    amount: 2800,
    amountFormatted: '₹2,800',
    status: 'Settled',
    icon: 'car',
    iconColor: '#38BDF8',
    badgeBg: 'rgba(56, 189, 248, 0.15)',
    badgeBorder: 'rgba(56, 189, 248, 0.30)',
  },
];

const FILTER_CHIPS = ['All', 'Active', 'Claims', 'Expired', 'Renewal'] as const;

export function VehicleInsuranceScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const showToast = useToastStore((s) => s.showToast);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [claims, setClaims] = useState<IClaimRecord[]>(INITIAL_CLAIMS);

  // Modal States
  const [selectedClaim, setSelectedClaim] = useState<IClaimRecord | null>(null);
  const [policyDetailsVisible, setPolicyDetailsVisible] = useState(false);
  const [renewModalVisible, setRenewModalVisible] = useState(false);
  const [fileClaimModalVisible, setFileClaimModalVisible] = useState(false);
  const [addPolicyModalVisible, setAddPolicyModalVisible] = useState(false);

  // New Claim Form state
  const [newClaimType, setNewClaimType] = useState('Minor Accident');
  const [newClaimLocation, setNewClaimLocation] = useState('');
  const [newClaimAmount, setNewClaimAmount] = useState('');

  // Filtered Claims
  const filteredClaims = useMemo(() => {
    return claims.filter((c) => {
      const matchesSearch =
        searchQuery.trim() === '' ||
        c.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.claimNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.status.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (activeFilter === 'All') return true;
      if (activeFilter === 'Active') return true;
      if (activeFilter === 'Claims') return true;
      if (activeFilter === 'Expired') return false;
      if (activeFilter === 'Renewal') return c.status === 'Under Review';

      return true;
    });
  }, [claims, searchQuery, activeFilter]);

  const handleFileNewClaim = () => {
    if (!newClaimLocation.trim()) {
      showToast('Incident location is required', 'warning');
      return;
    }
    const amt = parseFloat(newClaimAmount.replace(/[^0-9.]/g, '')) || 5000;

    const newRecord: IClaimRecord = {
      id: `clm_${Date.now()}`,
      type: newClaimType,
      claimNumber: `CLM-2025-${Math.floor(100 + Math.random() * 900)}`,
      date: 'Aug 27, 2025',
      location: newClaimLocation.trim(),
      provider: 'Toyota Insurance',
      amount: amt,
      amountFormatted: `₹${amt.toLocaleString()}`,
      status: 'Under Review',
      icon: 'car-sport',
      iconColor: '#EF4444',
      badgeBg: 'rgba(239, 68, 68, 0.15)',
      badgeBorder: 'rgba(239, 68, 68, 0.30)',
    };

    setClaims([newRecord, ...claims]);
    setNewClaimLocation('');
    setNewClaimAmount('');
    setFileClaimModalVisible(false);
    showToast('Claim submitted successfully. Under review.', 'success');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={440}>
          <Defs>
            <SvgLinearGradient id="insAmbientGlow" x1="0.80" y1="0" x2="0.95" y2="0.90">
              <Stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
              <Stop offset="35%" stopColor="#6366F1" stopOpacity="0.18" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={440} fill="url(#insAmbientGlow)" />
        </Svg>
      </View>

      {/* Scrollable Screen Content */}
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
        {/* 1. HEADER: Back Button + Neon Purple Shield + Title + (+)    */}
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
            <Ionicons name="chevron-back" size={20} color="#F8FAFC" />
          </TouchableOpacity>

          {/* Center Title & Neon Purple Badge */}
          <View style={styles.headerCenterRow}>
            <View style={styles.purpleShieldBadge}>
              <Ionicons name="shield-checkmark" size={20} color="#C084FC" />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Vehicle Insurance</Text>
              <Text style={styles.headerSubtitle}>
                Toyota Camry <Text style={{ color: '#38BDF8' }}>•</Text> 2024
              </Text>
            </View>
          </View>

          {/* Add (+) Action Button */}
          <TouchableOpacity
            style={[styles.headerSquareBtn, styles.headerAddBtn]}
            onPress={() => setAddPolicyModalVisible(true)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add insurance policy"
          >
            <Ionicons name="add" size={22} color="#38BDF8" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* 2. VEHICLE CONTEXT CARD (Toyota Camry)                       */}
        {/* ============================================================ */}
        <View style={styles.vehicleContextCard}>
          {/* Left: Camry Thumbnail */}
          <View style={styles.camryImageWrapper}>
            <Image
              source={{ uri: CAMRY_IMAGE }}
              style={styles.camryImage}
              resizeMode="cover"
            />
          </View>

          {/* Center: Details */}
          <View style={styles.vehicleContextCenter}>
            <Text style={styles.vehicleContextTitle}>Toyota Camry</Text>
            <Text style={styles.vehicleContextSpecs}>2024 • Petrol • Automatic</Text>
            <View style={styles.primaryPill}>
              <Text style={styles.primaryPillText}>Primary</Text>
            </View>
          </View>

          {/* Right: Insurance Status */}
          <View style={styles.vehicleContextRight}>
            <View style={styles.contextShieldBadge}>
              <Ionicons name="shield-checkmark" size={18} color="#C084FC" />
            </View>
            <Text style={styles.insuranceActiveText}>Insurance Active</Text>
            <Text style={styles.insuranceValidDate}>Valid until Sep 24, 2025</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 3. INSURANCE OVERVIEW (4 Columns)                            */}
        {/* ============================================================ */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewSectionTitle}>Insurance Overview</Text>

          <View style={styles.overviewMetricsRow}>
            {/* Col 1: 1 Active Policy (Purple) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)', borderColor: 'rgba(168, 85, 247, 0.35)' }]}>
                <Ionicons name="shield-checkmark" size={16} color="#C084FC" />
              </View>
              <Text style={styles.overviewMetricValue}>1</Text>
              <Text style={styles.overviewMetricLabel}>Active Policy</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 2: ₹18,500 Coverage (Blue) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)', borderColor: 'rgba(56, 189, 248, 0.35)' }]}>
                <Ionicons name="cash" size={16} color="#38BDF8" />
              </View>
              <Text style={styles.overviewMetricValue}>₹18,500</Text>
              <Text style={styles.overviewMetricLabel}>Coverage</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 3: 28 days Expires In (Orange) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(251, 146, 60, 0.15)', borderColor: 'rgba(251, 146, 60, 0.35)' }]}>
                <Ionicons name="calendar" size={16} color="#FB923C" />
              </View>
              <Text style={styles.overviewMetricValue}>28 days</Text>
              <Text style={styles.overviewMetricLabel}>Expires In</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 4: 3 Claims Covered (Green) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)', borderColor: 'rgba(52, 211, 153, 0.35)' }]}>
                <Ionicons name="checkmark-circle" size={16} color="#34D399" />
              </View>
              <Text style={styles.overviewMetricValue}>3</Text>
              <Text style={styles.overviewMetricLabel}>Claims Covered</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 4. CURRENT POLICY + NEEDS ATTENTION (65% / 35% Two Columns)  */}
        {/* ============================================================ */}
        <View style={styles.policyAttentionRow}>
          {/* Left Card: Current Insurance Policy (~65%) */}
          <View style={styles.currentPolicyCard}>
            <View style={styles.policyCardHeaderRow}>
              <Text style={styles.policyCardTitle}>Current Insurance Policy</Text>
              <View style={styles.activePill}>
                <Text style={styles.activePillText}>Active</Text>
              </View>
            </View>

            {/* Policy Provider Header */}
            <View style={styles.providerRow}>
              <View style={styles.providerIconBadge}>
                <Ionicons name="shield-checkmark" size={18} color="#C084FC" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.providerName}>Toyota Insurance</Text>
                <Text style={styles.providerType}>Comprehensive Insurance</Text>
                <Text style={styles.policyNumber}>Policy No. POL-TY-2025-082</Text>
              </View>
            </View>

            <View style={styles.policyInnerDivider} />

            {/* Dates Grid */}
            <View style={styles.policyDatesGrid}>
              <View style={styles.policyDateItem}>
                <Text style={styles.policyDateLabel}>Policy Start</Text>
                <Text style={styles.policyDateVal}>Aug 24, 2024</Text>
              </View>
              <View style={styles.policyDateItem}>
                <Text style={styles.policyDateLabel}>Policy Expiry</Text>
                <Text style={styles.policyDateVal}>Sep 24, 2025</Text>
              </View>
            </View>

            <View style={styles.policyInnerDivider} />

            {/* IDV & Premium Grid */}
            <View style={styles.policyDatesGrid}>
              <View style={styles.policyDateItem}>
                <Text style={styles.policyDateLabel}>Insured Declared Value</Text>
                <Text style={styles.policyAmountVal}>₹12,80,000</Text>
              </View>
              <View style={styles.policyDateItem}>
                <Text style={styles.policyDateLabel}>Premium Paid</Text>
                <Text style={styles.policyAmountVal}>₹18,500</Text>
              </View>
            </View>

            {/* Progress Bar */}
            <View style={styles.blueProgressBarTrack}>
              <View style={styles.blueProgressBarFill} />
            </View>

            {/* Bottom Row */}
            <View style={styles.policyBottomRow}>
              <Text style={styles.remainingDaysText}>28 days remaining</Text>
              <TouchableOpacity
                onPress={() => setPolicyDetailsVisible(true)}
                activeOpacity={0.7}
              >
                <Text style={styles.viewPolicyLink}>View Policy →</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Right Card: Needs Attention (~35%) */}
          <View style={styles.needsAttentionNarrowCard}>
            <Text style={styles.needsAttentionOrangeTag}>Needs Attention</Text>

            <View style={styles.orangeGlowingCalendarCircle}>
              <Ionicons name="calendar" size={24} color="#FB923C" />
            </View>

            <Text style={styles.renewalTitle}>Insurance Renewal</Text>
            <Text style={styles.renewalSubtitle}>Your vehicle insurance expires soon.</Text>

            <Text style={styles.renewalDate}>Sep 24, 2025</Text>
            <Text style={styles.renewalRemainingDays}>28 days remaining</Text>

            <View style={styles.orangeProgressBarTrack}>
              <View style={styles.orangeProgressBarFill} />
            </View>

            <TouchableOpacity
              onPress={() => setRenewModalVisible(true)}
              activeOpacity={0.7}
              style={styles.renewActionBtn}
            >
              <Text style={styles.renewActionText}>Renew Insurance →</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 5. INSURANCE CLAIMS (Active Claim with 6-Stage Timeline)     */}
        {/* ============================================================ */}
        <View style={styles.claimsCard}>
          <View style={styles.claimsHeaderRow}>
            <Text style={styles.claimsSectionTitle}>Insurance Claims</Text>
            <TouchableOpacity
              onPress={() => {
                setActiveFilter('Claims');
                showToast('Filtered to Insurance Claims', 'info');
              }}
              activeOpacity={0.7}
            >
              <Text style={styles.claimsCountLink}>1 claim →</Text>
            </TouchableOpacity>
          </View>

          {/* Active Claim Row */}
          <TouchableOpacity
            style={styles.activeClaimRow}
            onPress={() => setSelectedClaim(claims[0])}
            activeOpacity={0.7}
          >
            {/* Left: Red Accident Icon Badge */}
            <View style={styles.accidentIconBadge}>
              <Ionicons name="car-sport" size={18} color="#EF4444" />
            </View>

            {/* Center: Details */}
            <View style={styles.claimCenterCol}>
              <Text style={styles.claimTitle}>Minor Accident</Text>
              <Text style={styles.claimSub}>Claim #CLM-2025-082</Text>
              <Text style={styles.claimLocation}>Jun 22, 2025 • City Road</Text>
            </View>

            {/* Right: Amount & Status */}
            <View style={styles.claimRightCol}>
              <Text style={styles.claimAmount}>₹8,500</Text>
              <View style={styles.underReviewPill}>
                <Text style={styles.underReviewText}>Under Review</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#64748B" style={{ marginLeft: 6 }} />
          </TouchableOpacity>

          {/* 6-Stage Horizontal Timeline */}
          <View style={styles.timelineWrapper}>
            <View style={styles.timelineTrackLine} />
            <View style={styles.timelineActiveSegment} />

            <View style={styles.timelineStagesRow}>
              {/* Stage 1: Filed (Completed) */}
              <View style={styles.timelineStageCol}>
                <View style={styles.stageCheckCircle}>
                  <Ionicons name="checkmark" size={10} color="#FFFFFF" />
                </View>
                <Text style={styles.stageLabel}>Filed</Text>
                <Text style={styles.stageDate}>Jun 22</Text>
              </View>

              {/* Stage 2: Review (Completed) */}
              <View style={styles.timelineStageCol}>
                <View style={styles.stageCheckCircle}>
                  <Ionicons name="checkmark" size={10} color="#FFFFFF" />
                </View>
                <Text style={styles.stageLabel}>Review</Text>
                <Text style={styles.stageDate}>Jun 25</Text>
              </View>

              {/* Stage 3: Documents (Completed) */}
              <View style={styles.timelineStageCol}>
                <View style={styles.stageCheckCircle}>
                  <Ionicons name="checkmark" size={10} color="#FFFFFF" />
                </View>
                <Text style={styles.stageLabel}>Documents</Text>
                <Text style={styles.stageDate}>Jun 28</Text>
              </View>

              {/* Stage 4: Under Review (Current) */}
              <View style={styles.timelineStageCol}>
                <View style={styles.stageCurrentCircle}>
                  <View style={styles.stageCurrentDot} />
                </View>
                <Text style={[styles.stageLabel, { color: '#FB923C', fontWeight: '700' }]}>Under Review</Text>
                <Text style={[styles.stageDate, { color: '#FB923C' }]}>Current</Text>
              </View>

              {/* Stage 5: Approved (Future) */}
              <View style={styles.timelineStageCol}>
                <View style={styles.stageFutureCircle} />
                <Text style={styles.stageLabel}>Approved</Text>
              </View>

              {/* Stage 6: Settled (Future) */}
              <View style={styles.timelineStageCol}>
                <View style={styles.stageFutureCircle} />
                <Text style={styles.stageLabel}>Settled</Text>
              </View>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 6. CLAIM HISTORY (3 Rows)                                    */}
        {/* ============================================================ */}
        <View style={styles.historyCard}>
          <Text style={styles.historySectionTitle}>Claim History</Text>

          {filteredClaims.map((item, index) => {
            const isLast = index === filteredClaims.length - 1;
            const isReview = item.status === 'Under Review';

            return (
              <React.Fragment key={item.id}>
                <TouchableOpacity
                  style={styles.historyRow}
                  onPress={() => setSelectedClaim(item)}
                  activeOpacity={0.7}
                >
                  {/* Left: Icon Badge */}
                  <View style={[styles.historyIconBadge, { backgroundColor: item.badgeBg, borderColor: item.badgeBorder }]}>
                    <Ionicons name={item.icon} size={18} color={item.iconColor} />
                  </View>

                  {/* Center: Details */}
                  <View style={styles.historyCenterCol}>
                    <Text style={styles.historyName}>{item.type}</Text>
                    <Text style={styles.historySub}>
                      {item.date} <Text style={{ color: '#64748B' }}>•</Text> {item.provider}
                    </Text>
                  </View>

                  {/* Right: Amount + Pill + Chevron */}
                  <View style={styles.historyRightGroup}>
                    <Text style={styles.historyAmount}>{item.amountFormatted}</Text>
                    <View
                      style={[
                        styles.claimStatusPill,
                        isReview ? styles.pillOrange : styles.pillGreen,
                      ]}
                    >
                      <Text
                        style={[
                          styles.claimStatusText,
                          isReview ? styles.textOrange : styles.textGreen,
                        ]}
                      >
                        {item.status}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color="#64748B" />
                  </View>
                </TouchableOpacity>

                {!isLast && <View style={styles.historyDivider} />}
              </React.Fragment>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* 7. COVERAGE + ADD-ONS (2 Equal Cards)                        */}
        {/* ============================================================ */}
        <View style={styles.coverageAddonsRow}>
          {/* Left: Coverage */}
          <View style={styles.coverageCard}>
            <View style={styles.coverageHeaderRow}>
              <Text style={styles.coverageHeading}>Coverage</Text>
              <View style={styles.smallShieldBadge}>
                <Ionicons name="shield-checkmark" size={14} color="#C084FC" />
              </View>
            </View>

            <View style={styles.coverageItemRow}>
              <Text style={styles.coverageItemLabel}>Own Damage</Text>
              <Text style={styles.coverageStatusGreen}>Covered</Text>
            </View>
            <View style={styles.coverageItemRow}>
              <Text style={styles.coverageItemLabel}>Third Party</Text>
              <Text style={styles.coverageStatusGreen}>Covered</Text>
            </View>
            <View style={styles.coverageItemRow}>
              <Text style={styles.coverageItemLabel}>Theft Protection</Text>
              <Text style={styles.coverageStatusGreen}>Covered</Text>
            </View>
            <View style={styles.coverageItemRow}>
              <Text style={styles.coverageItemLabel}>Natural Disaster</Text>
              <Text style={styles.coverageStatusGreen}>Covered</Text>
            </View>
          </View>

          {/* Right: Add-ons */}
          <View style={styles.coverageCard}>
            <View style={styles.coverageHeaderRow}>
              <Text style={styles.coverageHeading}>Add-ons</Text>
              <View style={styles.smallSparkleBadge}>
                <Ionicons name="sparkles" size={14} color="#C084FC" />
              </View>
            </View>

            <View style={styles.coverageItemRow}>
              <Text style={styles.coverageItemLabel}>Zero Depreciation</Text>
              <Text style={styles.coverageStatusGreen}>Yes</Text>
            </View>
            <View style={styles.coverageItemRow}>
              <Text style={styles.coverageItemLabel}>Roadside Assistance</Text>
              <Text style={styles.coverageStatusGreen}>Yes</Text>
            </View>
            <View style={styles.coverageItemRow}>
              <Text style={styles.coverageItemLabel}>Engine Protection</Text>
              <Text style={styles.coverageStatusGreen}>Yes</Text>
            </View>
            <View style={styles.coverageItemRow}>
              <Text style={styles.coverageItemLabel}>Personal Accident</Text>
              <Text style={styles.coverageStatusGreen}>Yes</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 8. INSURANCE DOCUMENTS (Links to UI-32 Vehicle Documents)    */}
        {/* ============================================================ */}
        <TouchableOpacity
          style={styles.documentsCard}
          onPress={() => navigation.navigate('VehicleDocuments')}
          activeOpacity={0.8}
        >
          <View style={styles.docIconCircle}>
            <Ionicons name="document-text" size={18} color="#C084FC" />
          </View>
          <View style={styles.docCenterCol}>
            <Text style={styles.docCardTitle}>Insurance Documents</Text>
            <Text style={styles.docCardSubtitle}>Policy • Certificate • Claim Documents</Text>
          </View>
          <View style={styles.docRightCol}>
            <Text style={styles.docCountText}>4 Documents</Text>
            <Ionicons name="chevron-forward" size={16} color="#64748B" />
          </View>
        </TouchableOpacity>

        {/* ============================================================ */}
        {/* 9. SEARCH + FILTER ROW                                       */}
        {/* ============================================================ */}
        <View style={styles.searchFilterRow}>
          {/* Search Input */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={16} color="#64748B" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search insurance records..."
              placeholderTextColor="#64748B"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Ionicons name="close-circle" size={16} color="#64748B" />
              </TouchableOpacity>
            )}
          </View>

          {/* Filter Button */}
          <TouchableOpacity
            style={styles.filterBtn}
            onPress={() => {
              setActiveFilter(activeFilter === 'All' ? 'Renewal' : 'All');
              showToast('Toggled filter view', 'info');
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="funnel-outline" size={15} color="#F8FAFC" />
            <Text style={styles.filterBtnText}>Filters</Text>
            <View style={styles.filterBadgeCircle}>
              <Text style={styles.filterBadgeText}>1</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* 10. FILTER CHIPS ROW                                         */}
        {/* ============================================================ */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterChipsScroll}
          contentContainerStyle={styles.filterChipsContent}
        >
          {FILTER_CHIPS.map((chip) => {
            const isActive = activeFilter === chip;
            return (
              <TouchableOpacity
                key={chip}
                style={[
                  styles.filterChip,
                  isActive ? styles.filterChipActive : styles.filterChipInactive,
                ]}
                onPress={() => setActiveFilter(chip)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isActive ? styles.filterChipTextActive : styles.filterChipTextInactive,
                  ]}
                >
                  {chip}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ============================================================ */}
        {/* 11. QUICK ACTIONS (4 Equal Cards)                            */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.quickActionsHeading}>Quick Actions</Text>

          <View style={styles.quickActionsRow}>
            {/* 1. Add Policy (Purple) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setAddPolicyModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="shield-checkmark" size={18} color="#C084FC" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Add Policy</Text>
            </TouchableOpacity>

            {/* 2. File Claim (Orange) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setFileClaimModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(251, 146, 60, 0.15)' }]}>
                <Ionicons name="document-text" size={18} color="#FB923C" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>File Claim</Text>
            </TouchableOpacity>

            {/* 3. Renew Insurance (Blue) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setRenewModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="calendar-outline" size={18} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Renew Insurance</Text>
            </TouchableOpacity>

            {/* 4. Documents (Cyan) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('VehicleDocuments')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="document-outline" size={18} color="#22D3EE" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Documents</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* =====================================================================
          INTERACTIVE MODALS & BOTTOM SHEETS
      ====================================================================== */}

      {/* 1. Policy Details Modal */}
      <Modal
        visible={policyDetailsVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setPolicyDetailsVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setPolicyDetailsVisible(false)}
        >
          <View style={styles.modalCard}>
            <View style={styles.modalHandle} />
            <View style={styles.modalHeaderRow}>
              <View style={styles.providerIconBadge}>
                <Ionicons name="shield-checkmark" size={22} color="#C084FC" />
              </View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.modalTitle}>Toyota Comprehensive Policy</Text>
                <Text style={styles.modalSub}>POL-TY-2025-082</Text>
              </View>
              <View style={styles.activePill}>
                <Text style={styles.activePillText}>Active</Text>
              </View>
            </View>

            <View style={styles.modalDetailsBox}>
              <View style={styles.modalDetailItem}>
                <Text style={styles.modalDetailLabel}>Insured Vehicle</Text>
                <Text style={styles.modalDetailVal}>Toyota Camry 2024</Text>
              </View>
              <View style={styles.modalDetailItem}>
                <Text style={styles.modalDetailLabel}>IDV (Insured Declared Value)</Text>
                <Text style={styles.modalDetailVal}>₹12,80,000</Text>
              </View>
              <View style={styles.modalDetailItem}>
                <Text style={styles.modalDetailLabel}>Annual Premium</Text>
                <Text style={styles.modalDetailVal}>₹18,500</Text>
              </View>
              <View style={styles.modalDetailItem}>
                <Text style={styles.modalDetailLabel}>Policy Validity</Text>
                <Text style={[styles.modalDetailVal, { color: '#34D399' }]}>Aug 24, 2024 – Sep 24, 2025</Text>
              </View>
              <View style={styles.modalDetailItem}>
                <Text style={styles.modalDetailLabel}>NCB (No Claim Bonus)</Text>
                <Text style={styles.modalDetailVal}>35%</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.modalPrimaryBtn}
              onPress={() => {
                setPolicyDetailsVisible(false);
                setRenewModalVisible(true);
              }}
            >
              <Text style={styles.modalPrimaryBtnText}>Renew Policy Early</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 2. Claim Details Modal */}
      <Modal
        visible={!!selectedClaim}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedClaim(null)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setSelectedClaim(null)}
        >
          <View style={styles.modalCard}>
            {selectedClaim && (
              <>
                <View style={styles.modalHandle} />
                <View style={styles.modalHeaderRow}>
                  <View style={[styles.historyIconBadge, { backgroundColor: selectedClaim.badgeBg, borderColor: selectedClaim.badgeBorder }]}>
                    <Ionicons name={selectedClaim.icon} size={20} color={selectedClaim.iconColor} />
                  </View>
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.modalTitle}>{selectedClaim.type}</Text>
                    <Text style={styles.modalSub}>{selectedClaim.claimNumber}</Text>
                  </View>
                  <Text style={styles.modalCost}>{selectedClaim.amountFormatted}</Text>
                </View>

                <View style={styles.modalDetailsBox}>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Date of Incident</Text>
                    <Text style={styles.modalDetailVal}>{selectedClaim.date}</Text>
                  </View>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Location</Text>
                    <Text style={styles.modalDetailVal}>{selectedClaim.location}</Text>
                  </View>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Insurance Provider</Text>
                    <Text style={styles.modalDetailVal}>{selectedClaim.provider}</Text>
                  </View>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Current Status</Text>
                    <Text style={[styles.modalDetailVal, { color: selectedClaim.status === 'Under Review' ? '#FB923C' : '#34D399' }]}>
                      {selectedClaim.status}
                    </Text>
                  </View>
                </View>

                <View style={styles.modalActionButtonsRow}>
                  <TouchableOpacity
                    style={styles.modalPrimaryBtn}
                    onPress={() => {
                      setSelectedClaim(null);
                      showToast('Claim document packet opened', 'info');
                    }}
                  >
                    <Ionicons name="document-text-outline" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                    <Text style={styles.modalPrimaryBtnText}>View Documents</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.modalSecondaryBtn}
                    onPress={() => {
                      setSelectedClaim(null);
                      showToast('Adjuster contact initiated', 'info');
                    }}
                  >
                    <Ionicons name="call-outline" size={18} color="#38BDF8" />
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 3. Renew Insurance Modal */}
      <Modal
        visible={renewModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setRenewModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setRenewModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalHeading}>Renew Toyota Insurance</Text>
            <Text style={styles.modalSubText}>
              Renew comprehensive coverage for Toyota Camry (2024) starting Sep 24, 2025.
            </Text>
            <View style={styles.modalDetailsBox}>
              <View style={styles.modalDetailItem}>
                <Text style={styles.modalDetailLabel}>Renewal Premium</Text>
                <Text style={[styles.modalDetailVal, { color: '#38BDF8' }]}>₹18,500 / year</Text>
              </View>
              <View style={styles.modalDetailItem}>
                <Text style={styles.modalDetailLabel}>Coverage Period</Text>
                <Text style={styles.modalDetailVal}>Sep 24, 2025 – Sep 24, 2026</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.saveModalBtn}
              onPress={() => {
                setRenewModalVisible(false);
                showToast('Insurance policy successfully renewed!', 'success');
              }}
            >
              <Text style={styles.saveModalBtnText}>Confirm & Pay ₹18,500</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 4. File Claim Modal */}
      <Modal
        visible={fileClaimModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setFileClaimModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setFileClaimModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalHeading}>File an Insurance Claim</Text>

            <Text style={styles.inputLabel}>Incident Type</Text>
            <View style={styles.claimTypeChipRow}>
              {['Minor Accident', 'Windshield Damage', 'Theft', 'Parking Damage'].map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.claimTypeChip, newClaimType === t && styles.claimTypeChipActive]}
                  onPress={() => setNewClaimType(t)}
                >
                  <Text style={[styles.claimTypeChipText, newClaimType === t && styles.claimTypeChipTextActive]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.inputLabel}>Location of Incident</Text>
            <TextInput
              style={styles.modalInput}
              value={newClaimLocation}
              onChangeText={setNewClaimLocation}
              placeholder="e.g. MG Road Junction, City"
              placeholderTextColor="#64748B"
            />

            <Text style={styles.inputLabel}>Estimated Damage Amount (₹)</Text>
            <TextInput
              style={styles.modalInput}
              value={newClaimAmount}
              onChangeText={setNewClaimAmount}
              placeholder="e.g. 8,500"
              placeholderTextColor="#64748B"
              keyboardType="numeric"
            />

            <TouchableOpacity style={styles.saveModalBtn} onPress={handleFileNewClaim}>
              <Text style={styles.saveModalBtnText}>Submit Claim</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 5. Add Policy Modal */}
      <Modal
        visible={addPolicyModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setAddPolicyModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setAddPolicyModalVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalHeading}>Add Insurance Policy</Text>
            <Text style={styles.modalSubText}>
              Link or upload a new third-party / bumper-to-bumper policy certificate.
            </Text>
            <TouchableOpacity
              style={styles.saveModalBtn}
              onPress={() => {
                setAddPolicyModalVisible(false);
                showToast('Policy details captured', 'success');
              }}
            >
              <Ionicons name="shield-checkmark" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.saveModalBtnText}>Link Policy Document</Text>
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
    right: 0,
    left: 0,
    height: 440,
    zIndex: 0,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  headerSquareBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerAddBtn: {
    borderColor: 'rgba(56, 189, 248, 0.35)',
  },
  headerCenterRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  purpleShieldBadge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(168, 85, 247, 0.18)',
    borderWidth: 1.5,
    borderColor: '#C084FC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  headerTextWrapper: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 1,
  },
  vehicleContextCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    padding: 12,
    marginBottom: 14,
  },
  camryImageWrapper: {
    width: 100,
    height: 56,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#070D18',
    marginRight: 12,
  },
  camryImage: {
    width: '100%',
    height: '100%',
  },
  vehicleContextCenter: {
    flex: 1,
  },
  vehicleContextTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  vehicleContextSpecs: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 1,
  },
  primaryPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.40)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
  },
  primaryPillText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#38BDF8',
  },
  vehicleContextRight: {
    alignItems: 'center',
    marginLeft: 8,
  },
  contextShieldBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  insuranceActiveText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#34D399',
  },
  insuranceValidDate: {
    fontSize: 9,
    color: '#94A3B8',
    marginTop: 1,
  },
  overviewCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  overviewSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 12,
  },
  overviewMetricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overviewMetricCol: {
    flex: 1,
    alignItems: 'center',
  },
  overviewIconBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  overviewMetricValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  overviewMetricLabel: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 2,
    textAlign: 'center',
  },
  overviewDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  policyAttentionRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  currentPolicyCard: {
    flex: 1.8,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    padding: 12,
  },
  policyCardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  policyCardTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  activePill: {
    backgroundColor: 'rgba(52, 211, 153, 0.12)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  activePillText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#34D399',
  },
  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  providerIconBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  providerName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  providerType: {
    fontSize: 10,
    color: '#94A3B8',
  },
  policyNumber: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 1,
  },
  policyInnerDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginVertical: 8,
  },
  policyDatesGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  policyDateItem: {
    flex: 1,
  },
  policyDateLabel: {
    fontSize: 9,
    color: '#94A3B8',
  },
  policyDateVal: {
    fontSize: 11,
    fontWeight: '600',
    color: '#F8FAFC',
    marginTop: 1,
  },
  policyAmountVal: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F8FAFC',
    marginTop: 1,
  },
  blueProgressBarTrack: {
    width: '100%',
    height: 4,
    borderRadius: 2,
    backgroundColor: '#1E293B',
    marginTop: 10,
    overflow: 'hidden',
  },
  blueProgressBarFill: {
    width: '72%',
    height: '100%',
    backgroundColor: '#0284C7',
  },
  policyBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  remainingDaysText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FB923C',
  },
  viewPolicyLink: {
    fontSize: 10,
    fontWeight: '600',
    color: '#38BDF8',
  },
  needsAttentionNarrowCard: {
    flex: 1.1,
    backgroundColor: 'rgba(20, 14, 14, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.35)',
    borderRadius: 18,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  needsAttentionOrangeTag: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FB923C',
    alignSelf: 'flex-start',
  },
  orangeGlowingCalendarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    borderWidth: 1.5,
    borderColor: '#FB923C',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
  },
  renewalTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#F8FAFC',
    textAlign: 'center',
  },
  renewalSubtitle: {
    fontSize: 8,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 1,
  },
  renewalDate: {
    fontSize: 11,
    fontWeight: '600',
    color: '#F8FAFC',
    marginTop: 4,
  },
  renewalRemainingDays: {
    fontSize: 9,
    color: '#FB923C',
    fontWeight: '600',
  },
  orangeProgressBarTrack: {
    width: '90%',
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#334155',
    marginVertical: 6,
    overflow: 'hidden',
  },
  orangeProgressBarFill: {
    width: '65%',
    height: '100%',
    backgroundColor: '#FB923C',
  },
  renewActionBtn: {
    paddingVertical: 2,
  },
  renewActionText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FB923C',
  },
  claimsCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  claimsHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  claimsSectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  claimsCountLink: {
    fontSize: 12,
    fontWeight: '600',
    color: '#38BDF8',
  },
  activeClaimRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(2, 6, 23, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 12,
    padding: 10,
    marginBottom: 14,
  },
  accidentIconBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  claimCenterCol: {
    flex: 1,
  },
  claimTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  claimSub: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 1,
  },
  claimLocation: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 1,
  },
  claimRightCol: {
    alignItems: 'flex-end',
  },
  claimAmount: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  underReviewPill: {
    backgroundColor: 'rgba(251, 146, 60, 0.15)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 2,
  },
  underReviewText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#FB923C',
  },
  timelineWrapper: {
    position: 'relative',
    paddingVertical: 8,
    paddingHorizontal: 6,
  },
  timelineTrackLine: {
    position: 'absolute',
    top: 15,
    left: 20,
    right: 20,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
  },
  timelineActiveSegment: {
    position: 'absolute',
    top: 15,
    left: 20,
    width: '60%',
    height: 2,
    backgroundColor: '#FB923C',
  },
  timelineStagesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timelineStageCol: {
    alignItems: 'center',
    width: 48,
  },
  stageCheckCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  stageCurrentCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(251, 146, 60, 0.20)',
    borderWidth: 1.5,
    borderColor: '#FB923C',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  stageCurrentDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FB923C',
  },
  stageFutureCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#475569',
    backgroundColor: '#0B1320',
    marginBottom: 4,
  },
  stageLabel: {
    fontSize: 8,
    color: '#94A3B8',
    textAlign: 'center',
  },
  stageDate: {
    fontSize: 8,
    color: '#64748B',
    marginTop: 1,
  },
  historyCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    marginBottom: 14,
  },
  historySectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
    paddingHorizontal: 14,
    paddingTop: 14,
    marginBottom: 6,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  historyIconBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  historyCenterCol: {
    flex: 1,
  },
  historyName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  historySub: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 1,
  },
  historyRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  historyAmount: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  claimStatusPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  pillOrange: {
    backgroundColor: 'rgba(251, 146, 60, 0.15)',
  },
  pillGreen: {
    backgroundColor: 'rgba(52, 211, 153, 0.15)',
  },
  claimStatusText: {
    fontSize: 9,
    fontWeight: '600',
  },
  textOrange: {
    color: '#FB923C',
  },
  textGreen: {
    color: '#34D399',
  },
  historyDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginHorizontal: 14,
  },
  coverageAddonsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  coverageCard: {
    flex: 1,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 12,
  },
  coverageHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  coverageHeading: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  smallShieldBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallSparkleBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverageItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  coverageItemLabel: {
    fontSize: 10,
    color: '#94A3B8',
  },
  coverageStatusGreen: {
    fontSize: 10,
    fontWeight: '600',
    color: '#34D399',
  },
  documentsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
  },
  docIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  docCenterCol: {
    flex: 1,
  },
  docCardTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  docCardSubtitle: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 1,
  },
  docRightCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  docCountText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#38BDF8',
  },
  searchFilterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  searchContainer: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#F8FAFC',
    padding: 0,
  },
  filterBtn: {
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 6,
  },
  filterBtnText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#F8FAFC',
  },
  filterBadgeCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#0284C7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  filterChipsScroll: {
    marginBottom: 14,
  },
  filterChipsContent: {
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filterChipActive: {
    backgroundColor: 'rgba(14, 165, 233, 0.15)',
    borderWidth: 1,
    borderColor: '#38BDF8',
  },
  filterChipInactive: {
    backgroundColor: 'rgba(15, 23, 42, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  filterChipText: {
    fontSize: 12,
  },
  filterChipTextActive: {
    fontWeight: '600',
    color: '#38BDF8',
  },
  filterChipTextInactive: {
    fontWeight: '500',
    color: '#94A3B8',
  },
  quickActionsSection: {
    marginBottom: 10,
  },
  quickActionsHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 10,
  },
  quickActionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  quickActionLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#F8FAFC',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: '#0B1320',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    padding: 20,
    paddingBottom: 36,
  },
  modalHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.20)',
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  modalSub: {
    fontSize: 12,
    color: '#94A3B8',
  },
  modalCost: {
    fontSize: 16,
    fontWeight: '700',
    color: '#34D399',
  },
  modalDetailsBox: {
    backgroundColor: 'rgba(2, 6, 23, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },
  modalDetailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalDetailLabel: {
    fontSize: 12,
    color: '#94A3B8',
  },
  modalDetailVal: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  modalActionButtonsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  modalPrimaryBtn: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#0284C7',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalPrimaryBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  modalSecondaryBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(14, 165, 233, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 8,
  },
  modalSubText: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 16,
    lineHeight: 18,
  },
  inputLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 10,
    marginBottom: 4,
  },
  claimTypeChipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 6,
  },
  claimTypeChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(15, 23, 42, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  claimTypeChipActive: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderColor: '#EF4444',
  },
  claimTypeChipText: {
    fontSize: 11,
    color: '#94A3B8',
  },
  claimTypeChipTextActive: {
    color: '#EF4444',
    fontWeight: '600',
  },
  modalInput: {
    height: 44,
    borderRadius: 10,
    backgroundColor: 'rgba(2, 6, 23, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 12,
    fontSize: 13,
    color: '#F8FAFC',
  },
  saveModalBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#0284C7',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  saveModalBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
