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
  Line,
  Polyline,
  Circle,
  Path,
  G,
} from 'react-native-svg';

import { useRepairRecords } from '../api/hooks';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

// Reference dataset matching UI-29 source of truth
interface IRepairHistoryItem {
  id: string;
  title: string;
  date: string;
  workshop: string;
  cost: string;
  costNumeric: number;
  status: 'Completed' | 'Insurance Claim' | 'In Progress';
  category: 'Repairs' | 'Accidents' | 'Insurance' | 'Service';
  iconType: 'oil' | 'brake' | 'bumper' | 'ac' | 'accident' | 'headlight';
  invoiceNumber?: string;
  notes?: string;
  partsReplaced?: string[];
  warranty?: string;
}

const INITIAL_REPAIR_RECORDS: IRepairHistoryItem[] = [
  {
    id: 'rep_1',
    title: 'Oil Change & Filter',
    date: 'Aug 22, 2025',
    workshop: 'Toyota Service Center',
    cost: '₹3,200',
    costNumeric: 3200,
    status: 'Completed',
    category: 'Repairs',
    iconType: 'oil',
    invoiceNumber: 'INV-2025-8842',
    notes: 'Synthetic 0W-20 engine oil replacement, OEM oil filter replacement and multi-point check.',
    partsReplaced: ['Toyota Genuine Synthetic 0W-20 (4.5L)', 'Oil Filter Element', 'Drain Plug Washer'],
    warranty: '6 months / 10,000 km',
  },
  {
    id: 'rep_2',
    title: 'Brake Pad Replacement',
    date: 'Aug 10, 2025',
    workshop: 'Toyota Service Center',
    cost: '₹5,800',
    costNumeric: 5800,
    status: 'Completed',
    category: 'Repairs',
    iconType: 'brake',
    invoiceNumber: 'INV-2025-8319',
    notes: 'Front ceramic brake pads replaced. Brake discs polished and cleaned. Rotor runout verified.',
    partsReplaced: ['Front Ceramic Brake Pad Set (OEM)', 'Caliper Pin Grease', 'Brake Cleaner'],
    warranty: '12 months / 20,000 km',
  },
  {
    id: 'rep_3',
    title: 'Front Bumper Repair',
    date: 'Jul 18, 2025',
    workshop: 'AutoCare Workshop',
    cost: '₹4,250',
    costNumeric: 4250,
    status: 'Completed',
    category: 'Accidents',
    iconType: 'bumper',
    invoiceNumber: 'AC-2025-4102',
    notes: 'Minor scratch touch-up, lower bumper realignment, and anti-scratch ceramic clear coat applied.',
    partsReplaced: ['Bumper Mounting Clips (4 pcs)', 'Pearl Black Metallic Basecoat'],
    warranty: '12 months paint warranty',
  },
  {
    id: 'rep_4',
    title: 'AC Gas Refill',
    date: 'Jul 05, 2025',
    workshop: 'CoolDrive Auto',
    cost: '₹1,500',
    costNumeric: 1500,
    status: 'Completed',
    category: 'Repairs',
    iconType: 'ac',
    invoiceNumber: 'CDA-2025-1108',
    notes: 'R134a refrigerant vacuuming and recharge. Cabin pollen air filter inspected and cleaned.',
    partsReplaced: ['R134a Refrigerant Gas (550g)', 'Compressor Oil Top-up (50ml)'],
    warranty: '3 months leak warranty',
  },
  {
    id: 'rep_5',
    title: 'Minor Accident',
    date: 'Jun 22, 2025',
    workshop: 'City Road',
    cost: '₹12,000',
    costNumeric: 12000,
    status: 'Insurance Claim',
    category: 'Accidents',
    iconType: 'accident',
    invoiceNumber: 'CLM-2025-082',
    notes: 'Side fender dent removal and panel repainting covered under cashless insurance claim.',
    partsReplaced: ['Right Fender Panel Bracket', 'Side Indicator Assembly'],
    warranty: 'Claim under active review',
  },
  {
    id: 'rep_6',
    title: 'Headlight Replacement',
    date: 'May 14, 2025',
    workshop: 'Toyota Service Center',
    cost: '₹2,000',
    costNumeric: 2000,
    status: 'Completed',
    category: 'Repairs',
    iconType: 'headlight',
    invoiceNumber: 'INV-2025-5021',
    notes: 'Left projector LED DRL bulb replacement and beam alignment calibration.',
    partsReplaced: ['OEM High-Beam LED Module', 'Sealing O-Ring'],
    warranty: '12 months replacement warranty',
  },
];

const FILTER_TABS = ['All', 'Repairs', 'Accidents', 'Insurance', 'Completed', 'Pending'] as const;

export function RepairHistoryScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const vehicleId = route.params?.vehicleId || 'veh_camry';

  const { data: _backendRecords } = useRepairRecords(vehicleId);
  const showToast = useToastStore((s) => s.showToast);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<IRepairHistoryItem | null>(null);
  const [records, setRecords] = useState<IRepairHistoryItem[]>(INITIAL_REPAIR_RECORDS);

  // Additional Modals
  const [addRepairModalVisible, setAddRepairModalVisible] = useState(false);
  const [claimModalVisible, setClaimModalVisible] = useState(false);
  const [reportIncidentModalVisible, setReportIncidentModalVisible] = useState(false);

  // Add Repair Form State
  const [newTitle, setNewTitle] = useState('');
  const [newWorkshop, setNewWorkshop] = useState('Toyota Service Center');
  const [newCost, setNewCost] = useState('');
  const [newDate, setNewDate] = useState('Aug 27, 2025');
  const [newCategory, setNewCategory] = useState<'Repairs' | 'Accidents' | 'Insurance'>('Repairs');
  const [newNotes, setNewNotes] = useState('');

  // Filtered and Searched Records
  const filteredRecords = useMemo(() => {
    return records.filter((rec) => {
      // 1. Search filter
      const matchesSearch =
        searchQuery.trim() === '' ||
        rec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.workshop.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.date.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.cost.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.status.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      // 2. Tab filter
      if (activeFilter === 'All') return true;
      if (activeFilter === 'Repairs') return rec.category === 'Repairs';
      if (activeFilter === 'Accidents') return rec.category === 'Accidents';
      if (activeFilter === 'Insurance') return rec.status === 'Insurance Claim' || rec.category === 'Insurance';
      if (activeFilter === 'Completed') return rec.status === 'Completed';
      if (activeFilter === 'Pending') return rec.status === 'Insurance Claim' || rec.status === 'In Progress';

      return true;
    });
  }, [records, searchQuery, activeFilter]);

  const handleAddNewRepair = () => {
    if (!newTitle.trim() || !newCost.trim()) {
      Alert.alert('Required Fields', 'Please enter a repair title and cost amount.');
      return;
    }

    const cleanCost = parseInt(newCost.replace(/[^0-9]/g, ''), 10) || 0;
    const formattedCost = `₹${cleanCost.toLocaleString()}`;

    const newRecordItem: IRepairHistoryItem = {
      id: `rep_${Date.now()}`,
      title: newTitle.trim(),
      date: newDate,
      workshop: newWorkshop.trim(),
      cost: formattedCost,
      costNumeric: cleanCost,
      status: newCategory === 'Insurance' ? 'Insurance Claim' : 'Completed',
      category: newCategory,
      iconType: 'oil',
      invoiceNumber: `INV-2025-${Math.floor(1000 + Math.random() * 9000)}`,
      notes: newNotes.trim() || 'Logged via LifeOS Quick Add',
      partsReplaced: ['Service Consumables'],
      warranty: 'Standard 6 Months',
    };

    setRecords((prev) => [newRecordItem, ...prev]);
    setAddRepairModalVisible(false);
    setNewTitle('');
    setNewCost('');
    setNewNotes('');
    showToast('Repair record added successfully', 'success');
  };

  const handleDeleteRecord = (id: string) => {
    Alert.alert('Delete Repair Record', 'Are you sure you want to delete this repair history entry?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          setRecords((prev) => prev.filter((r) => r.id !== id));
          setSelectedRecord(null);
          showToast('Repair record deleted', 'success');
        },
      },
    ]);
  };

  // Helper to render record icon badge
  const renderRecordIcon = (iconType: IRepairHistoryItem['iconType']) => {
    switch (iconType) {
      case 'oil':
        return (
          <View style={[styles.historyIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)', borderColor: 'rgba(56, 189, 248, 0.35)' }]}>
            <Ionicons name="water" size={16} color="#38BDF8" />
          </View>
        );
      case 'brake':
        return (
          <View style={[styles.historyIconBadge, { backgroundColor: 'rgba(249, 115, 22, 0.15)', borderColor: 'rgba(249, 115, 22, 0.35)' }]}>
            <Ionicons name="disc-outline" size={16} color="#F97316" />
          </View>
        );
      case 'bumper':
        return (
          <View style={[styles.historyIconBadge, { backgroundColor: 'rgba(239, 68, 68, 0.15)', borderColor: 'rgba(239, 68, 68, 0.35)' }]}>
            <Ionicons name="car-outline" size={16} color="#EF4444" />
          </View>
        );
      case 'ac':
        return (
          <View style={[styles.historyIconBadge, { backgroundColor: 'rgba(34, 211, 238, 0.15)', borderColor: 'rgba(34, 211, 238, 0.35)' }]}>
            <Ionicons name="snow" size={16} color="#22D3EE" />
          </View>
        );
      case 'accident':
        return (
          <View style={[styles.historyIconBadge, { backgroundColor: 'rgba(239, 68, 68, 0.15)', borderColor: 'rgba(239, 68, 68, 0.4)' }]}>
            <Ionicons name="warning-outline" size={16} color="#EF4444" />
          </View>
        );
      case 'headlight':
      default:
        return (
          <View style={[styles.historyIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)', borderColor: 'rgba(56, 189, 248, 0.35)' }]}>
            <Ionicons name="bulb-outline" size={16} color="#38BDF8" />
          </View>
        );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow (Upper-Right Blue / Indigo Glow) */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={440}>
          <Defs>
            <SvgLinearGradient id="repairAmbientGlow" x1="0.80" y1="0" x2="0.95" y2="0.90">
              <Stop offset="0%" stopColor="#0369A1" stopOpacity="0.45" />
              <Stop offset="45%" stopColor="#1E1B4B" stopOpacity="0.22" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={440} fill="url(#repairAmbientGlow)" />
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
        {/* 1. HEADER: Back Button + Neon Orange Repair Badge + Title + (+) Button */}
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
            <View style={styles.repairBadgeContainer}>
              <Ionicons name="construct" size={20} color="#FB923C" />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Repair History</Text>
              <Text style={styles.headerSubtitle}>Toyota Camry • 2024</Text>
            </View>
          </View>

          {/* Add (+) Button */}
          <TouchableOpacity
            style={[styles.headerSquareBtn, styles.headerAddBtn]}
            onPress={() => setAddRepairModalVisible(true)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add repair record"
          >
            <Ionicons name="add" size={24} color="#38BDF8" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* 2. VEHICLE CONTEXT CARD                                      */}
        {/* ============================================================ */}
        <View style={styles.vehicleContextCard}>
          {/* Left: Vehicle Image blending into card */}
          <View style={styles.contextImageWrapper}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=300&auto=format&fit=crop&q=80',
              }}
              style={styles.contextCarImage}
              resizeMode="cover"
            />
            <View style={styles.contextImageOverlay} />
          </View>

          {/* Center: Vehicle Details */}
          <View style={styles.contextDetailsCol}>
            <Text style={styles.contextCarTitle}>Toyota Camry</Text>
            <Text style={styles.contextCarSub}>2024 • Petrol • Automatic</Text>
            <View style={styles.contextPrimaryPill}>
              <Text style={styles.contextPrimaryText}>Primary</Text>
            </View>
          </View>

          {/* Vertical Divider */}
          <View style={styles.contextVerticalDivider} />

          {/* Right: Current Odometer */}
          <View style={styles.contextOdometerCol}>
            <View style={styles.contextOdoIconBadge}>
              <Ionicons name="car" size={15} color="#22D3EE" />
            </View>
            <Text style={styles.contextOdoLabel}>Current Odometer</Text>
            <Text style={styles.contextOdoValue}>24,580 km</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 3. REPAIR OVERVIEW (4 Columns)                               */}
        {/* ============================================================ */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewSectionTitle}>Repair Overview</Text>

          <View style={styles.overviewRow}>
            {/* Col 1: 3 Repairs */}
            <View style={styles.overviewCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="construct" size={14} color="#38BDF8" />
              </View>
              <Text style={styles.overviewValueText}>3</Text>
              <Text style={styles.overviewLabelText}>Repairs</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 2: ₹18,750 Total Cost */}
            <View style={styles.overviewCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Text style={styles.rupeeSymbolText}>₹</Text>
              </View>
              <Text style={styles.overviewValueText}>₹18,750</Text>
              <Text style={styles.overviewLabelText}>Total Cost</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 3: 1 Insurance Claim */}
            <View style={styles.overviewCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(249, 115, 22, 0.15)' }]}>
                <Ionicons name="shield-checkmark" size={14} color="#FB923C" />
              </View>
              <Text style={styles.overviewValueText}>1</Text>
              <Text style={styles.overviewLabelText}>Insurance Claim</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 4: 24,580 km Odometer */}
            <View style={styles.overviewCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="speedometer-outline" size={14} color="#22D3EE" />
              </View>
              <Text style={styles.overviewValueText}>24,580 km</Text>
              <Text style={styles.overviewLabelText}>Current Odometer</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 4. NEEDS ATTENTION CARD (Orange Warning & Timeline)           */}
        {/* ============================================================ */}
        <TouchableOpacity
          style={styles.needsAttentionCard}
          onPress={() => setClaimModalVisible(true)}
          activeOpacity={0.85}
        >
          {/* Card Top Section */}
          <View style={styles.attentionTopRow}>
            {/* Left Content */}
            <View style={styles.attentionLeftCol}>
              <Text style={styles.attentionEyebrow}>Needs Attention</Text>
              <Text style={styles.attentionMainTitle}>Insurance Claim</Text>
              <Text style={styles.attentionClaimNo}>Claim #CLM-2025-082</Text>
              <View style={styles.underReviewPill}>
                <Text style={styles.underReviewPillText}>Under Review</Text>
              </View>
            </View>

            {/* Center Glowing Icon */}
            <View style={styles.attentionGlowIconWrapper}>
              <Ionicons name="document-text" size={24} color="#FB923C" />
              <View style={styles.attentionIconCheckBadge}>
                <Ionicons name="shield-checkmark" size={10} color="#FB923C" />
              </View>
            </View>

            {/* Right Meta */}
            <View style={styles.attentionRightCol}>
              <Text style={styles.attentionInsurerText}>Toyota Insurance</Text>
              <Text style={styles.attentionClaimedAmt}>₹8,500 <Text style={styles.claimedMuted}>claimed</Text></Text>
              <Text style={styles.attentionFiledDate}>Filed Aug 18, 2025</Text>
            </View>
          </View>

          {/* Horizontal Insurance Status Timeline */}
          <View style={styles.timelineWrapper}>
            <View style={styles.timelineTrackContainer}>
              {/* Connector Bar */}
              <View style={styles.timelineBarBase} />
              <View style={[styles.timelineBarActive, { width: '38%' }]} />

              {/* Node 1: Filed */}
              <View style={[styles.timelineNodeBox, { left: '4%' }]}>
                <View style={styles.timelineDotFilled}>
                  <Ionicons name="checkmark" size={9} color="#020409" />
                </View>
                <Text style={styles.timelineNodeTextActive}>Filed</Text>
              </View>

              {/* Node 2: Review (Current) */}
              <View style={[styles.timelineNodeBox, { left: '36%' }]}>
                <View style={styles.timelineDotGlowingOrange}>
                  <View style={styles.timelineInnerDotOrange} />
                </View>
                <Text style={[styles.timelineNodeTextActive, { color: '#FB923C' }]}>Review</Text>
              </View>

              {/* Node 3: Approved */}
              <View style={[styles.timelineNodeBox, { left: '68%' }]}>
                <View style={styles.timelineDotInactive} />
                <Text style={styles.timelineNodeTextInactive}>Approved</Text>
              </View>

              {/* Node 4: Settled */}
              <View style={[styles.timelineNodeBox, { left: '96%' }]}>
                <View style={styles.timelineDotInactive} />
                <Text style={styles.timelineNodeTextInactive}>Settled</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* ============================================================ */}
        {/* 5. SEARCH + FILTER ROW                                       */}
        {/* ============================================================ */}
        <View style={styles.searchFilterRow}>
          {/* Search Input */}
          <View style={styles.searchFieldContainer}>
            <Ionicons name="search-outline" size={16} color="#94A3B8" style={{ marginRight: 6 }} />
            <TextInput
              style={styles.searchTextInput}
              placeholder="Search repair records..."
              placeholderTextColor="#64748B"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Ionicons name="close-circle" size={15} color="#94A3B8" />
              </TouchableOpacity>
            )}
          </View>

          {/* Filter Button */}
          <TouchableOpacity
            style={styles.filterBtn}
            onPress={() => setFilterModalVisible(true)}
            activeOpacity={0.7}
          >
            <Ionicons name="funnel-outline" size={14} color="#38BDF8" style={{ marginRight: 4 }} />
            <Text style={styles.filterBtnText}>Filters</Text>
            <View style={styles.filterBadgePill}>
              <Text style={styles.filterBadgeText}>1</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Filter Chips Bar */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterChipsScrollView}
          contentContainerStyle={styles.filterChipsContainer}
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <TouchableOpacity
                key={tab}
                style={[
                  styles.filterChip,
                  isActive && styles.filterChipActive,
                  tab === 'Accidents' && isActive && styles.filterChipAccidentActive,
                  tab === 'Insurance' && isActive && styles.filterChipInsuranceActive,
                ]}
                onPress={() => setActiveFilter(tab)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isActive && styles.filterChipTextActive,
                    tab === 'Accidents' && isActive && { color: '#F87171' },
                    tab === 'Insurance' && isActive && { color: '#FB923C' },
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ============================================================ */}
        {/* 6. REPAIR HISTORY LIST (Continuous Large Glass Card)         */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>Repair History</Text>
          <Text style={styles.recordsCountText}>{filteredRecords.length} records</Text>
        </View>

        <View style={styles.historyContinuousCard}>
          {filteredRecords.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="construct-outline" size={32} color="#64748B" style={{ marginBottom: 6 }} />
              <Text style={styles.emptyTitle}>No matching repair records</Text>
              <Text style={styles.emptySubtitle}>Try changing your search terms or filter selection</Text>
            </View>
          ) : (
            filteredRecords.map((rec, index) => {
              const isLast = index === filteredRecords.length - 1;
              return (
                <View key={rec.id}>
                  <TouchableOpacity
                    style={styles.historyItemRow}
                    onPress={() => setSelectedRecord(rec)}
                    activeOpacity={0.7}
                  >
                    {/* Icon Badge */}
                    {renderRecordIcon(rec.iconType)}

                    {/* Main Title & Workshop */}
                    <View style={styles.historyMainCol}>
                      <Text style={styles.historyItemTitle} numberOfLines={1}>
                        {rec.title}
                      </Text>
                      <Text style={styles.historyItemSub} numberOfLines={1}>
                        {rec.date} • {rec.workshop}
                      </Text>
                    </View>

                    {/* Cost & Status */}
                    <View style={styles.historyCostCol}>
                      <Text style={styles.historyCostText}>{rec.cost}</Text>
                      {rec.status === 'Completed' ? (
                        <View style={styles.statusCompletedPill}>
                          <Text style={styles.statusCompletedText}>Completed</Text>
                        </View>
                      ) : (
                        <View style={styles.statusClaimPill}>
                          <Text style={styles.statusClaimText}>Insurance Claim</Text>
                        </View>
                      )}
                    </View>

                    {/* Chevron */}
                    <Ionicons name="chevron-forward" size={14} color="#64748B" style={{ marginLeft: 6 }} />
                  </TouchableOpacity>

                  {!isLast && <View style={styles.historyDivider} />}
                </View>
              );
            })
          )}
        </View>

        {/* ============================================================ */}
        {/* 7. SUMMARY CARDS (Total Repairs + Average Cost Side-by-Side) */}
        {/* ============================================================ */}
        <View style={styles.twoColumnRow}>
          {/* Left: Total Repairs (Purple) */}
          <View style={styles.columnBlock}>
            <View style={styles.summaryMiniCard}>
              {/* Background Vehicle Silhouette */}
              <View style={styles.cardGraphicOverlay} pointerEvents="none">
                <Svg width={140} height={70} viewBox="0 0 140 70">
                  <Path
                    d="M 15 50 L 30 32 C 40 28, 65 24, 85 24 C 95 24, 115 32, 125 42 L 132 50 Z"
                    fill="none"
                    stroke="rgba(192, 132, 252, 0.12)"
                    strokeWidth={1.5}
                  />
                  <Circle cx="38" cy="50" r="8" fill="none" stroke="rgba(192, 132, 252, 0.15)" strokeWidth={1.5} />
                  <Circle cx="108" cy="50" r="8" fill="none" stroke="rgba(192, 132, 252, 0.15)" strokeWidth={1.5} />
                </Svg>
              </View>

              <View style={styles.miniIconBadgePurple}>
                <Ionicons name="construct" size={16} color="#C084FC" />
              </View>

              <Text style={styles.summaryCardLabel}>Total Repairs</Text>
              <Text style={styles.summaryCardValue}>₹18,750</Text>
              <Text style={styles.summaryCardSub}>5 completed repairs</Text>
            </View>
          </View>

          {/* Right: Average Cost (Cyan) */}
          <View style={styles.columnBlock}>
            <View style={styles.summaryMiniCard}>
              {/* Background Mini Line Chart Graphic */}
              <View style={styles.cardGraphicOverlay} pointerEvents="none">
                <Svg width={140} height={70} viewBox="0 0 140 70">
                  <Polyline
                    points="10,55 35,42 60,48 85,28 110,36 130,20"
                    fill="none"
                    stroke="rgba(56, 189, 248, 0.2)"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <Circle cx="85" cy="28" r="3" fill="#38BDF8" opacity={0.5} />
                  <Circle cx="130" cy="20" r="3" fill="#38BDF8" opacity={0.7} />
                </Svg>
              </View>

              <View style={styles.miniIconBadgeCyan}>
                <Ionicons name="bar-chart" size={16} color="#38BDF8" />
              </View>

              <Text style={styles.summaryCardLabel}>Average Cost</Text>
              <Text style={styles.summaryCardValue}>₹3,750</Text>
              <Text style={styles.summaryCardSub}>per repair</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 8. INSURANCE CLAIMS CARD                                     */}
        {/* ============================================================ */}
        <TouchableOpacity
          style={styles.insuranceClaimsCard}
          onPress={() => setClaimModalVisible(true)}
          activeOpacity={0.85}
        >
          {/* Header Row */}
          <View style={styles.insuranceHeaderRow}>
            <Text style={styles.insuranceTitle}>Insurance Claims</Text>
            <View style={styles.insuranceHeaderRight}>
              <Text style={styles.insuranceClaimCountText}>1 claim</Text>
              <Ionicons name="chevron-forward" size={14} color="#FB923C" />
            </View>
          </View>

          {/* Main Info Row */}
          <View style={styles.claimMainRow}>
            {/* Red / Orange Claim Icon */}
            <View style={styles.claimRedBadge}>
              <Ionicons name="document-text" size={18} color="#EF4444" />
              <View style={styles.claimCheckMini}>
                <Ionicons name="shield-checkmark" size={9} color="#FB923C" />
              </View>
            </View>

            {/* Details */}
            <View style={styles.claimDetailsCol}>
              <Text style={styles.claimIncidentTitle}>Minor Accident</Text>
              <Text style={styles.claimSubInfo}>Claim #CLM-2025-082 • Jun 22, 2025</Text>
              <Text style={styles.claimInsurerName}>Toyota Insurance</Text>
            </View>

            {/* Amount & Status */}
            <View style={styles.claimAmountCol}>
              <Text style={styles.claimAmountText}>₹8,500</Text>
              <View style={styles.underReviewPillSmall}>
                <Text style={styles.underReviewPillTextSmall}>Under Review</Text>
              </View>
            </View>
          </View>

          {/* 6-Stage Progress Timeline */}
          <View style={styles.sixStageTimelineWrapper}>
            <View style={styles.sixStageTrack}>
              {/* Completed Bar */}
              <View style={[styles.sixStageActiveLine, { width: '58%' }]} />

              {/* Stage 1: Filed */}
              <View style={[styles.sixStageNode, { left: '0%' }]}>
                <View style={styles.nodeCompletedGreen}>
                  <Ionicons name="checkmark" size={8} color="#020409" />
                </View>
                <Text style={styles.nodeTitle}>Filed</Text>
                <Text style={styles.nodeSub}>Jun 22</Text>
              </View>

              {/* Stage 2: Review */}
              <View style={[styles.sixStageNode, { left: '19%' }]}>
                <View style={styles.nodeCompletedGreen}>
                  <Ionicons name="checkmark" size={8} color="#020409" />
                </View>
                <Text style={styles.nodeTitle}>Review</Text>
                <Text style={styles.nodeSub}>Jun 25</Text>
              </View>

              {/* Stage 3: Documents */}
              <View style={[styles.sixStageNode, { left: '39%' }]}>
                <View style={styles.nodeCompletedGreen}>
                  <Ionicons name="checkmark" size={8} color="#020409" />
                </View>
                <Text style={styles.nodeTitle}>Documents</Text>
                <Text style={styles.nodeSub}>Jun 28</Text>
              </View>

              {/* Stage 4: Under Review (Current Glowing) */}
              <View style={[styles.sixStageNode, { left: '60%' }]}>
                <View style={styles.nodeGlowingOrange}>
                  <View style={styles.nodeInnerOrange} />
                </View>
                <Text style={[styles.nodeTitle, { color: '#FB923C', fontWeight: '700' }]}>Under Review</Text>
              </View>

              {/* Stage 5: Approved */}
              <View style={[styles.sixStageNode, { left: '80%' }]}>
                <View style={styles.nodeInactiveGray} />
                <Text style={styles.nodeTitleInactive}>Approved</Text>
              </View>

              {/* Stage 6: Settled */}
              <View style={[styles.sixStageNode, { left: '98%' }]}>
                <View style={styles.nodeInactiveGray} />
                <Text style={styles.nodeTitleInactive}>Settled</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>

        {/* ============================================================ */}
        {/* 9. QUICK ACTIONS (4 Equal Action Cards)                      */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionHeaderTitle}>Quick Actions</Text>

          <View style={styles.quickActionsRow}>
            {/* 1. Add Repair (Orange) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setAddRepairModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(249, 115, 22, 0.15)' }]}>
                <Ionicons name="add-circle-outline" size={17} color="#FB923C" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>+ Add Repair</Text>
            </TouchableOpacity>

            {/* 2. Report Incident (Red) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setReportIncidentModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
                <Ionicons name="warning-outline" size={17} color="#EF4444" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Report Incident</Text>
            </TouchableOpacity>

            {/* 3. Insurance Claim (Purple) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setClaimModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="shield-checkmark-outline" size={17} color="#C084FC" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Insurance Claim</Text>
            </TouchableOpacity>

            {/* 4. Service History (Cyan) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('ServiceHistory')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="construct-outline" size={17} color="#22D3EE" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Service History</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* ============================================================ */}
      {/* FILTER BOTTOM SHEET MODAL                                    */}
      {/* ============================================================ */}
      <Modal
        visible={filterModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setFilterModalVisible(false)}
        >
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalSheetTitle}>Filter Repair Records</Text>

            {FILTER_TABS.map((opt) => (
              <TouchableOpacity
                key={opt}
                style={styles.filterOptionItem}
                onPress={() => {
                  setActiveFilter(opt);
                  setFilterModalVisible(false);
                  showToast(`Filter set to: ${opt}`, 'info');
                }}
              >
                <Text
                  style={[
                    styles.filterOptionText,
                    activeFilter === opt && { color: '#38BDF8', fontWeight: '700' },
                  ]}
                >
                  {opt}
                </Text>
                {activeFilter === opt && <Ionicons name="checkmark" size={18} color="#38BDF8" />}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* ============================================================ */}
      {/* REPAIR RECORD DETAIL MODAL                                   */}
      {/* ============================================================ */}
      <Modal
        visible={!!selectedRecord}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedRecord(null)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setSelectedRecord(null)}
        >
          {selectedRecord && (
            <View style={styles.detailSheet}>
              <View style={styles.modalHandle} />

              <View style={styles.detailHeaderRow}>
                <View style={styles.detailTitleWrapper}>
                  <Text style={styles.detailTitle}>{selectedRecord.title}</Text>
                  <Text style={styles.detailSubtitle}>
                    {selectedRecord.date} • {selectedRecord.workshop}
                  </Text>
                </View>
                <View
                  style={[
                    styles.detailStatusPill,
                    selectedRecord.status === 'Completed' ? styles.statusCompletedPill : styles.statusClaimPill,
                  ]}
                >
                  <Text
                    style={
                      selectedRecord.status === 'Completed'
                        ? styles.statusCompletedText
                        : styles.statusClaimText
                    }
                  >
                    {selectedRecord.status}
                  </Text>
                </View>
              </View>

              <View style={styles.detailCostBanner}>
                <Text style={styles.detailCostLabel}>Total Invoice Amount</Text>
                <Text style={styles.detailCostValue}>{selectedRecord.cost}</Text>
              </View>

              {/* Info Grid */}
              <View style={styles.detailInfoGrid}>
                <View style={styles.detailInfoItem}>
                  <Text style={styles.detailInfoKey}>Invoice Number</Text>
                  <Text style={styles.detailInfoVal}>{selectedRecord.invoiceNumber || 'INV-2025-001'}</Text>
                </View>
                <View style={styles.detailInfoItem}>
                  <Text style={styles.detailInfoKey}>Category</Text>
                  <Text style={styles.detailInfoVal}>{selectedRecord.category}</Text>
                </View>
                <View style={styles.detailInfoItem}>
                  <Text style={styles.detailInfoKey}>Warranty</Text>
                  <Text style={styles.detailInfoVal}>{selectedRecord.warranty || 'N/A'}</Text>
                </View>
                <View style={styles.detailInfoItem}>
                  <Text style={styles.detailInfoKey}>Vehicle</Text>
                  <Text style={styles.detailInfoVal}>Toyota Camry 2024</Text>
                </View>
              </View>

              {/* Parts Replaced */}
              {selectedRecord.partsReplaced && selectedRecord.partsReplaced.length > 0 && (
                <View style={styles.detailPartsBox}>
                  <Text style={styles.detailSectionLabel}>Parts & Items Replaced</Text>
                  {selectedRecord.partsReplaced.map((part, idx) => (
                    <View key={idx} style={styles.detailPartItem}>
                      <Ionicons name="checkbox-outline" size={13} color="#34D399" style={{ marginRight: 6 }} />
                      <Text style={styles.detailPartText}>{part}</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* Notes */}
              {selectedRecord.notes && (
                <View style={styles.detailNotesBox}>
                  <Text style={styles.detailSectionLabel}>Service Notes</Text>
                  <Text style={styles.detailNotesText}>{selectedRecord.notes}</Text>
                </View>
              )}

              {/* Action Buttons */}
              <View style={styles.detailActionsRow}>
                <TouchableOpacity
                  style={styles.detailActionBtnSecondary}
                  onPress={() => {
                    showToast('Downloading invoice PDF...', 'info');
                  }}
                >
                  <Ionicons name="download-outline" size={16} color="#38BDF8" style={{ marginRight: 4 }} />
                  <Text style={styles.detailActionTextSecondary}>Invoice</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.detailActionBtnSecondary}
                  onPress={() => {
                    showToast('Calling workshop: +91 98765 43210', 'info');
                  }}
                >
                  <Ionicons name="call-outline" size={16} color="#34D399" style={{ marginRight: 4 }} />
                  <Text style={[styles.detailActionTextSecondary, { color: '#34D399' }]}>Call</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.detailActionBtnDanger}
                  onPress={() => handleDeleteRecord(selectedRecord.id)}
                >
                  <Ionicons name="trash-outline" size={16} color="#EF4444" />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </TouchableOpacity>
      </Modal>

      {/* ============================================================ */}
      {/* ADD REPAIR MODAL                                             */}
      {/* ============================================================ */}
      <Modal
        visible={addRepairModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setAddRepairModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setAddRepairModalVisible(false)}
        >
          <View style={styles.addModalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalSheetTitle}>Add Repair Record</Text>

            <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 420 }}>
              {/* Title */}
              <Text style={styles.formInputLabel}>Repair / Service Title *</Text>
              <TextInput
                style={styles.formTextInput}
                placeholder="e.g. Battery Replacement, Spark Plugs"
                placeholderTextColor="#64748B"
                value={newTitle}
                onChangeText={setNewTitle}
              />

              {/* Workshop */}
              <Text style={styles.formInputLabel}>Workshop / Service Center</Text>
              <TextInput
                style={styles.formTextInput}
                placeholder="Toyota Service Center"
                placeholderTextColor="#64748B"
                value={newWorkshop}
                onChangeText={setNewWorkshop}
              />

              {/* Cost & Date Row */}
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.formInputLabel}>Total Cost (₹) *</Text>
                  <TextInput
                    style={styles.formTextInput}
                    placeholder="e.g. 4500"
                    placeholderTextColor="#64748B"
                    keyboardType="numeric"
                    value={newCost}
                    onChangeText={setNewCost}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.formInputLabel}>Date</Text>
                  <TextInput
                    style={styles.formTextInput}
                    placeholder="Aug 27, 2025"
                    placeholderTextColor="#64748B"
                    value={newDate}
                    onChangeText={setNewDate}
                  />
                </View>
              </View>

              {/* Category Picker */}
              <Text style={styles.formInputLabel}>Category</Text>
              <View style={styles.formCategoryRow}>
                {(['Repairs', 'Accidents', 'Insurance'] as const).map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.formCategoryPill,
                      newCategory === cat && styles.formCategoryPillActive,
                    ]}
                    onPress={() => setNewCategory(cat)}
                  >
                    <Text
                      style={[
                        styles.formCategoryPillText,
                        newCategory === cat && styles.formCategoryPillTextActive,
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Notes */}
              <Text style={styles.formInputLabel}>Notes / Description</Text>
              <TextInput
                style={[styles.formTextInput, { height: 64, textAlignVertical: 'top' }]}
                placeholder="Details of parts replaced, labor charges, etc."
                placeholderTextColor="#64748B"
                multiline
                value={newNotes}
                onChangeText={setNewNotes}
              />
            </ScrollView>

            {/* Form Action Buttons */}
            <View style={styles.formButtonRow}>
              <TouchableOpacity
                style={styles.formCancelBtn}
                onPress={() => setAddRepairModalVisible(false)}
              >
                <Text style={styles.formCancelBtnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.formSubmitBtn}
                onPress={handleAddNewRepair}
              >
                <Text style={styles.formSubmitBtnText}>Save Record</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* ============================================================ */}
      {/* INSURANCE CLAIM DETAIL MODAL                                 */}
      {/* ============================================================ */}
      <Modal
        visible={claimModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setClaimModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setClaimModalVisible(false)}
        >
          <View style={styles.detailSheet}>
            <View style={styles.modalHandle} />

            <View style={styles.detailHeaderRow}>
              <View style={styles.detailTitleWrapper}>
                <Text style={styles.detailTitle}>Insurance Claim #CLM-2025-082</Text>
                <Text style={styles.detailSubtitle}>Toyota Insurance • Comprehensive Cashless</Text>
              </View>
              <View style={styles.statusClaimPill}>
                <Text style={styles.statusClaimText}>Under Review</Text>
              </View>
            </View>

            <View style={styles.detailCostBanner}>
              <Text style={styles.detailCostLabel}>Total Claimed Amount</Text>
              <Text style={[styles.detailCostValue, { color: '#FB923C' }]}>₹8,500</Text>
            </View>

            <View style={styles.detailInfoGrid}>
              <View style={styles.detailInfoItem}>
                <Text style={styles.detailInfoKey}>Incident Date</Text>
                <Text style={styles.detailInfoVal}>Jun 22, 2025</Text>
              </View>
              <View style={styles.detailInfoItem}>
                <Text style={styles.detailInfoKey}>Surveyor Assigned</Text>
                <Text style={styles.detailInfoVal}>Rajesh Kumar</Text>
              </View>
              <View style={styles.detailInfoItem}>
                <Text style={styles.detailInfoKey}>Estimated Settlement</Text>
                <Text style={styles.detailInfoVal}>Sep 02, 2025</Text>
              </View>
              <View style={styles.detailInfoItem}>
                <Text style={styles.detailInfoKey}>Deductible</Text>
                <Text style={styles.detailInfoVal}>₹1,000</Text>
              </View>
            </View>

            <View style={styles.detailNotesBox}>
              <Text style={styles.detailSectionLabel}>Surveyor Remarks</Text>
              <Text style={styles.detailNotesText}>
                Fender dent inspection completed. Damage photos and workshop repair estimate forwarded to claims team for final settlement sanction.
              </Text>
            </View>

            <View style={styles.detailActionsRow}>
              <TouchableOpacity
                style={[styles.detailActionBtnSecondary, { flex: 1 }]}
                onPress={() => {
                  showToast('Connecting to Toyota Insurance hotline...', 'info');
                }}
              >
                <Ionicons name="call-outline" size={16} color="#FB923C" style={{ marginRight: 4 }} />
                <Text style={[styles.detailActionTextSecondary, { color: '#FB923C' }]}>Call Insurer</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.detailActionBtnSecondary, { flex: 1 }]}
                onPress={() => {
                  showToast('Claim document bundle downloaded', 'success');
                }}
              >
                <Ionicons name="document-attach-outline" size={16} color="#38BDF8" style={{ marginRight: 4 }} />
                <Text style={styles.detailActionTextSecondary}>Documents</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* ============================================================ */}
      {/* REPORT INCIDENT MODAL                                        */}
      {/* ============================================================ */}
      <Modal
        visible={reportIncidentModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setReportIncidentModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setReportIncidentModalVisible(false)}
        >
          <View style={styles.addModalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalSheetTitle}>Report Vehicle Incident</Text>

            <Text style={styles.formInputLabel}>Incident Description</Text>
            <TextInput
              style={[styles.formTextInput, { height: 72, textAlignVertical: 'top' }]}
              placeholder="Describe what happened, road location, damage..."
              placeholderTextColor="#64748B"
              multiline
            />

            <View style={{ flexDirection: 'row', gap: 10, marginVertical: 8 }}>
              <TouchableOpacity
                style={[styles.formCancelBtn, { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }]}
                onPress={() => showToast('Opening camera...', 'info')}
              >
                <Ionicons name="camera-outline" size={16} color="#38BDF8" style={{ marginRight: 4 }} />
                <Text style={[styles.formCancelBtnText, { color: '#38BDF8' }]}>Add Photos</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.formCancelBtn, { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }]}
                onPress={() => showToast('GPS location tagged', 'success')}
              >
                <Ionicons name="location-outline" size={16} color="#34D399" style={{ marginRight: 4 }} />
                <Text style={[styles.formCancelBtnText, { color: '#34D399' }]}>Attach GPS</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.formButtonRow}>
              <TouchableOpacity
                style={styles.formCancelBtn}
                onPress={() => setReportIncidentModalVisible(false)}
              >
                <Text style={styles.formCancelBtnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.formSubmitBtn, { backgroundColor: '#EF4444' }]}
                onPress={() => {
                  setReportIncidentModalVisible(false);
                  showToast('Incident logged. Emergency contacts alerted.', 'success');
                }}
              >
                <Text style={styles.formSubmitBtnText}>Submit Incident</Text>
              </TouchableOpacity>
            </View>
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
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerAddBtn: {
    borderColor: 'rgba(56, 189, 248, 0.35)',
    backgroundColor: 'rgba(14, 30, 52, 0.65)',
  },
  headerCenterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 12,
  },
  repairBadgeContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    borderWidth: 1.5,
    borderColor: 'rgba(249, 115, 22, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  headerTextWrapper: {
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.2,
  },
  headerSubtitle: {
    fontSize: 11.5,
    color: '#94A3B8',
    marginTop: 1,
  },

  /* Vehicle Context Card */
  vehicleContextCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 10,
    marginBottom: 12,
  },
  contextImageWrapper: {
    width: 76,
    height: 52,
    borderRadius: 10,
    overflow: 'hidden',
    marginRight: 10,
    position: 'relative',
  },
  contextCarImage: {
    width: '100%',
    height: '100%',
  },
  contextImageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(2, 4, 9, 0.15)',
  },
  contextDetailsCol: {
    flex: 1,
    justifyContent: 'center',
  },
  contextCarTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  contextCarSub: {
    fontSize: 10,
    color: '#9CA6B8',
    marginBottom: 4,
  },
  contextPrimaryPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(56, 189, 248, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.4)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  contextPrimaryText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#38BDF8',
  },
  contextVerticalDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginHorizontal: 8,
  },
  contextOdometerCol: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 80,
  },
  contextOdoIconBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(6, 182, 212, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(6, 182, 212, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  contextOdoLabel: {
    fontSize: 8.5,
    color: '#9CA6B8',
  },
  contextOdoValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F5F7FF',
  },

  /* Repair Overview (4 Columns) */
  overviewCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 10,
    marginBottom: 12,
  },
  overviewSectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 8,
  },
  overviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overviewCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overviewIconBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 3,
  },
  rupeeSymbolText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#C084FC',
  },
  overviewValueText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  overviewLabelText: {
    fontSize: 9,
    color: '#9CA6B8',
    textAlign: 'center',
  },
  overviewDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },

  /* Needs Attention Card */
  needsAttentionCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(18, 14, 12, 0.90)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.45)',
    padding: 12,
    marginBottom: 12,
  },
  attentionTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  attentionLeftCol: {
    flex: 1.2,
  },
  attentionEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FB923C',
    marginBottom: 2,
  },
  attentionMainTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  attentionClaimNo: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 1,
    marginBottom: 4,
  },
  underReviewPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.4)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  underReviewPillText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#FB923C',
  },
  attentionGlowIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    borderWidth: 1.5,
    borderColor: 'rgba(249, 115, 22, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    position: 'relative',
  },
  attentionIconCheckBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#020409',
    borderRadius: 6,
  },
  attentionRightCol: {
    flex: 1.1,
    alignItems: 'flex-end',
  },
  attentionInsurerText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  attentionClaimedAmt: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#F5F7FF',
    marginTop: 2,
  },
  claimedMuted: {
    fontSize: 9.5,
    fontWeight: '400',
    color: '#94A3B8',
  },
  attentionFiledDate: {
    fontSize: 9.5,
    color: '#94A3B8',
    marginTop: 2,
  },

  /* Timeline */
  timelineWrapper: {
    paddingHorizontal: 8,
    paddingTop: 4,
    paddingBottom: 8,
  },
  timelineTrackContainer: {
    height: 32,
    position: 'relative',
    justifyContent: 'center',
  },
  timelineBarBase: {
    position: 'absolute',
    left: '4%',
    right: '4%',
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    top: 7,
  },
  timelineBarActive: {
    position: 'absolute',
    left: '4%',
    height: 2,
    backgroundColor: '#FB923C',
    top: 7,
  },
  timelineNodeBox: {
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    transform: [{ translateX: -12 }],
  },
  timelineDotFilled: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FB923C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timelineDotGlowingOrange: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(249, 115, 22, 0.25)',
    borderWidth: 1.5,
    borderColor: '#FB923C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timelineInnerDotOrange: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FB923C',
  },
  timelineDotInactive: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    borderWidth: 1.5,
    borderColor: '#64748B',
  },
  timelineNodeTextActive: {
    fontSize: 9,
    fontWeight: '700',
    color: '#FB923C',
    marginTop: 4,
  },
  timelineNodeTextInactive: {
    fontSize: 9,
    color: '#64748B',
    marginTop: 5,
  },

  /* Search + Filter Row */
  searchFilterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  searchFieldContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 38,
  },
  searchTextInput: {
    flex: 1,
    fontSize: 12,
    color: '#F5F7FF',
    paddingVertical: 0,
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 38,
  },
  filterBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#38BDF8',
  },
  filterBadgePill: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#38BDF8',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5,
  },
  filterBadgeText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#020409',
  },

  /* Filter Chips */
  filterChipsScrollView: {
    marginBottom: 12,
  },
  filterChipsContainer: {
    flexDirection: 'row',
    gap: 6,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
  },
  filterChipActive: {
    backgroundColor: 'rgba(8, 28, 54, 0.85)',
    borderColor: '#38BDF8',
  },
  filterChipAccidentActive: {
    backgroundColor: 'rgba(38, 12, 16, 0.85)',
    borderColor: '#EF4444',
  },
  filterChipInsuranceActive: {
    backgroundColor: 'rgba(38, 20, 10, 0.85)',
    borderColor: '#FB923C',
  },
  filterChipText: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#94A3B8',
  },
  filterChipTextActive: {
    color: '#38BDF8',
    fontWeight: '700',
  },

  /* Section Header */
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionHeaderTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  recordsCountText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#38BDF8',
  },

  /* Continuous History Card */
  historyContinuousCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    overflow: 'hidden',
    marginBottom: 12,
  },
  historyItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  historyIconBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  historyMainCol: {
    flex: 1,
  },
  historyItemTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 2,
  },
  historyItemSub: {
    fontSize: 10,
    color: '#94A3B8',
  },
  historyCostCol: {
    alignItems: 'flex-end',
    marginLeft: 6,
  },
  historyCostText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 2,
  },
  statusCompletedPill: {
    backgroundColor: 'rgba(52, 211, 153, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.35)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  statusCompletedText: {
    fontSize: 8.5,
    fontWeight: '700',
    color: '#34D399',
  },
  statusClaimPill: {
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.35)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  statusClaimText: {
    fontSize: 8.5,
    fontWeight: '700',
    color: '#FB923C',
  },
  historyDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginLeft: 54,
  },
  emptyContainer: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#CBD5E1',
  },
  emptySubtitle: {
    fontSize: 10.5,
    color: '#64748B',
    marginTop: 2,
  },

  /* Two Column Summary Section */
  twoColumnRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  columnBlock: {
    flex: 1,
  },
  summaryMiniCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  cardGraphicOverlay: {
    position: 'absolute',
    right: -10,
    bottom: -10,
    opacity: 0.8,
  },
  miniIconBadgePurple: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(168, 85, 247, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  miniIconBadgeCyan: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  summaryCardLabel: {
    fontSize: 10.5,
    color: '#94A3B8',
  },
  summaryCardValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#F5F7FF',
    marginTop: 2,
    marginBottom: 1,
  },
  summaryCardSub: {
    fontSize: 9.5,
    color: '#94A3B8',
  },

  /* Insurance Claims Full-Width Card */
  insuranceClaimsCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 12,
    marginBottom: 14,
  },
  insuranceHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  insuranceTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  insuranceHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  insuranceClaimCountText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#FB923C',
  },
  claimMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  claimRedBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    position: 'relative',
  },
  claimCheckMini: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#020409',
    borderRadius: 5,
  },
  claimDetailsCol: {
    flex: 1,
  },
  claimIncidentTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  claimSubInfo: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 1,
  },
  claimInsurerName: {
    fontSize: 9.5,
    color: '#94A3B8',
  },
  claimAmountCol: {
    alignItems: 'flex-end',
  },
  claimAmountText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 2,
  },
  underReviewPillSmall: {
    backgroundColor: 'rgba(249, 115, 22, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.35)',
    borderRadius: 5,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  underReviewPillTextSmall: {
    fontSize: 8.5,
    fontWeight: '700',
    color: '#FB923C',
  },

  /* 6-Stage Timeline */
  sixStageTimelineWrapper: {
    paddingHorizontal: 4,
    paddingTop: 6,
    paddingBottom: 10,
  },
  sixStageTrack: {
    height: 38,
    position: 'relative',
    justifyContent: 'center',
  },
  sixStageActiveLine: {
    position: 'absolute',
    left: '0%',
    height: 2,
    backgroundColor: '#34D399',
    top: 7,
  },
  sixStageNode: {
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    transform: [{ translateX: -12 }],
  },
  nodeCompletedGreen: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#34D399',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nodeGlowingOrange: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(249, 115, 22, 0.25)',
    borderWidth: 1.5,
    borderColor: '#FB923C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nodeInnerOrange: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FB923C',
  },
  nodeInactiveGray: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    borderWidth: 1.5,
    borderColor: '#475569',
  },
  nodeTitle: {
    fontSize: 8.5,
    fontWeight: '600',
    color: '#CBD5E1',
    marginTop: 3,
  },
  nodeSub: {
    fontSize: 7.5,
    color: '#64748B',
  },
  nodeTitleInactive: {
    fontSize: 8.5,
    color: '#475569',
    marginTop: 4,
  },

  /* Quick Actions */
  quickActionsSection: {
    marginBottom: 12,
  },
  quickActionsRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 8,
  },
  quickActionCard: {
    flex: 1,
    borderRadius: 14,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingVertical: 10,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  quickActionLabel: {
    fontSize: 9.5,
    fontWeight: '600',
    color: '#CBD5E1',
    textAlign: 'center',
  },

  /* Modals & Sheets */
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 4, 9, 0.80)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#0B111E',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    padding: 20,
    paddingBottom: 36,
  },
  modalHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignSelf: 'center',
    marginBottom: 14,
  },
  modalSheetTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 14,
  },
  filterOptionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  filterOptionText: {
    fontSize: 14,
    color: '#CBD5E1',
  },

  /* Detail Sheet */
  detailSheet: {
    backgroundColor: '#0B111E',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    padding: 20,
    paddingBottom: 36,
  },
  detailHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  detailTitleWrapper: {
    flex: 1,
    marginRight: 8,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  detailSubtitle: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  detailStatusPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  detailCostBanner: {
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  detailCostLabel: {
    fontSize: 12,
    color: '#94A3B8',
  },
  detailCostValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#34D399',
  },
  detailInfoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  detailInfoItem: {
    width: '48%',
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    borderRadius: 10,
    padding: 8,
  },
  detailInfoKey: {
    fontSize: 9.5,
    color: '#94A3B8',
  },
  detailInfoVal: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F5F7FF',
    marginTop: 2,
  },
  detailPartsBox: {
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },
  detailSectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    marginBottom: 6,
  },
  detailPartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  detailPartText: {
    fontSize: 11,
    color: '#CBD5E1',
  },
  detailNotesBox: {
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    borderRadius: 10,
    padding: 10,
    marginBottom: 14,
  },
  detailNotesText: {
    fontSize: 11,
    color: '#CBD5E1',
    lineHeight: 16,
  },
  detailActionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  detailActionBtnSecondary: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
    borderRadius: 10,
    paddingVertical: 10,
  },
  detailActionTextSecondary: {
    fontSize: 12,
    fontWeight: '600',
    color: '#38BDF8',
  },
  detailActionBtnDanger: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  /* Add Form Sheet */
  addModalSheet: {
    backgroundColor: '#0B111E',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    padding: 20,
    paddingBottom: 36,
  },
  formInputLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 4,
    marginTop: 8,
  },
  formTextInput: {
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 12,
    color: '#F5F7FF',
  },
  formCategoryRow: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 4,
  },
  formCategoryPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
  },
  formCategoryPillActive: {
    backgroundColor: 'rgba(8, 28, 54, 0.9)',
    borderColor: '#38BDF8',
  },
  formCategoryPillText: {
    fontSize: 11,
    color: '#94A3B8',
  },
  formCategoryPillTextActive: {
    color: '#38BDF8',
    fontWeight: '700',
  },
  formButtonRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  formCancelBtn: {
    flex: 1,
    borderRadius: 10,
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingVertical: 10,
    alignItems: 'center',
  },
  formCancelBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#CBD5E1',
  },
  formSubmitBtn: {
    flex: 1,
    borderRadius: 10,
    backgroundColor: '#0284C7',
    paddingVertical: 10,
    alignItems: 'center',
  },
  formSubmitBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
