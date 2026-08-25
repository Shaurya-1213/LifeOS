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
  G,
} from 'react-native-svg';

import { useFuelLogs } from '../api/hooks';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

// Structured Fuel Records matching UI-28 reference
const INITIAL_FUEL_RECORDS = [
  {
    id: 'f1',
    date: 'Aug 24, 2025',
    station: 'Shell Petrol Pump',
    quantity: '42 L',
    amount: '₹4,061',
    pricePerLitre: '₹96.69/L',
    efficiency: '14.9 km/L',
    odometer: '24,580 km',
    fuelType: 'Petrol',
  },
  {
    id: 'f2',
    date: 'Aug 18, 2025',
    station: 'IndianOil',
    quantity: '44 L',
    amount: '₹4,180',
    pricePerLitre: '₹95.00/L',
    efficiency: '14.5 km/L',
    odometer: '24,160 km',
    fuelType: 'Petrol',
  },
  {
    id: 'f3',
    date: 'Aug 12, 2025',
    station: 'HP Petrol Pump',
    quantity: '40 L',
    amount: '₹3,920',
    pricePerLitre: '₹98.00/L',
    efficiency: '15.1 km/L',
    odometer: '23,720 km',
    fuelType: 'Petrol',
  },
  {
    id: 'f4',
    date: 'Aug 08, 2025',
    station: 'Bharat Petroleum',
    quantity: '38 L',
    amount: '₹3,534',
    pricePerLitre: '₹93.00/L',
    efficiency: '14.7 km/L',
    odometer: '23,320 km',
    fuelType: 'Petrol',
  },
  {
    id: 'f5',
    date: 'Aug 02, 2025',
    station: 'Shell Petrol Pump',
    quantity: '42 L',
    amount: '₹3,780',
    pricePerLitre: '₹90.00/L',
    efficiency: '14.2 km/L',
    odometer: '22,940 km',
    fuelType: 'Petrol',
  },
  {
    id: 'f6',
    date: 'Jul 28, 2025',
    station: 'IndianOil',
    quantity: '44 L',
    amount: '₹3,872',
    pricePerLitre: '₹88.00/L',
    efficiency: '14.3 km/L',
    odometer: '22,500 km',
    fuelType: 'Petrol',
  },
];

const PERIODS = ['Week', 'Month', '3 Months', 'Year'];
const FILTER_OPTIONS = ['All', 'Recent', 'Highest Cost', 'Highest Quantity', 'Petrol'];

export function FuelHistoryScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const vehicleId = route.params?.vehicleId || 'veh_camry';

  const { data: _backendLogs } = useFuelLogs(vehicleId);
  const showToast = useToastStore((s) => s.showToast);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('Month');
  const [activeFilter, setActiveFilter] = useState('All');
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any | null>(null);
  const [records, setRecords] = useState(INITIAL_FUEL_RECORDS);

  // Filtered Fuel Records
  const filteredRecords = useMemo(() => {
    return records
      .filter((rec) => {
        const matchesSearch =
          searchQuery.trim() === '' ||
          rec.station.toLowerCase().includes(searchQuery.toLowerCase()) ||
          rec.date.toLowerCase().includes(searchQuery.toLowerCase()) ||
          rec.quantity.toLowerCase().includes(searchQuery.toLowerCase()) ||
          rec.amount.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesSearch;
      })
      .sort((a, b) => {
        if (activeFilter === 'Highest Cost') {
          const costA = parseInt(a.amount.replace(/[^0-9]/g, ''), 10);
          const costB = parseInt(b.amount.replace(/[^0-9]/g, ''), 10);
          return costB - costA;
        }
        if (activeFilter === 'Highest Quantity') {
          const qtyA = parseInt(a.quantity.replace(/[^0-9]/g, ''), 10);
          const qtyB = parseInt(b.quantity.replace(/[^0-9]/g, ''), 10);
          return qtyB - qtyA;
        }
        return 0;
      });
  }, [records, searchQuery, activeFilter]);

  const handleDeleteRecord = (id: string) => {
    Alert.alert('Delete Record', 'Are you sure you want to delete this fuel record?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          setRecords((prev) => prev.filter((r) => r.id !== id));
          setSelectedRecord(null);
          showToast('Fuel record deleted', 'success');
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow (Cyan / Indigo Glow) */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={420}>
          <Defs>
            <SvgLinearGradient id="fuelHistoryGlow" x1="0.75" y1="0" x2="0.95" y2="0.95">
              <Stop offset="0%" stopColor="#0369A1" stopOpacity="0.45" />
              <Stop offset="50%" stopColor="#1E1B4B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={420} fill="url(#fuelHistoryGlow)" />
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
        {/* HEADER: Back Button + Neon Fuel Badge + Title + (+) Button   */}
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
            <View style={styles.fuelBadgeContainer}>
              <Ionicons name="water" size={22} color="#38BDF8" />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Fuel History</Text>
              <Text style={styles.headerSubtitle}>Toyota Camry • 2024</Text>
            </View>
          </View>

          {/* Add (+) Button */}
          <TouchableOpacity
            style={styles.headerSquareBtn}
            onPress={() => showToast('Add fuel log modal', 'info')}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add fuel log"
          >
            <Ionicons name="add" size={24} color="#38BDF8" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* VEHICLE CONTEXT CARD                                         */}
        {/* ============================================================ */}
        <View style={styles.vehicleContextCard}>
          {/* Left: Vehicle Image */}
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=300&auto=format&fit=crop&q=80',
            }}
            style={styles.contextCarImage}
            resizeMode="cover"
          />

          {/* Center: Vehicle Details */}
          <View style={styles.contextDetailsCol}>
            <Text style={styles.contextCarTitle}>Toyota Camry</Text>
            <Text style={styles.contextCarSub}>2024 • Petrol • Automatic</Text>
            <View style={styles.contextPrimaryPill}>
              <Text style={styles.contextPrimaryText}>Primary</Text>
            </View>
          </View>

          {/* Right: Current Fuel */}
          <View style={styles.contextFuelCol}>
            <View style={styles.contextFuelIconBadge}>
              <Ionicons name="water" size={14} color="#38BDF8" />
            </View>
            <Text style={styles.contextFuelLabel}>Current Fuel</Text>
            <Text style={styles.contextFuelValue}>68%</Text>
            {/* Progress Track */}
            <View style={styles.contextFuelTrack}>
              <View style={[styles.contextFuelFill, { width: '68%' }]} />
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* FUEL SUMMARY (4 Columns)                                     */}
        {/* ============================================================ */}
        <View style={styles.summaryCard}>
          <Text style={styles.summarySectionTitle}>Fuel Summary</Text>

          <View style={styles.summaryRow}>
            {/* Col 1: This Month */}
            <View style={styles.summaryCol}>
              <View style={[styles.summaryIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="wallet-outline" size={14} color="#38BDF8" />
              </View>
              <Text style={styles.summaryValueText}>₹8,420</Text>
              <Text style={styles.summaryLabelText}>This Month</Text>
            </View>

            <View style={styles.summaryDivider} />

            {/* Col 2: Fuel Filled */}
            <View style={styles.summaryCol}>
              <View style={[styles.summaryIconBadge, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="water-outline" size={14} color="#22D3EE" />
              </View>
              <Text style={styles.summaryValueText}>86 L</Text>
              <Text style={styles.summaryLabelText}>Fuel Filled</Text>
            </View>

            <View style={styles.summaryDivider} />

            {/* Col 3: Avg. Efficiency */}
            <View style={styles.summaryCol}>
              <View style={[styles.summaryIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                <Ionicons name="speedometer-outline" size={14} color="#34D399" />
              </View>
              <Text style={styles.summaryValueText}>14.8 km/L</Text>
              <Text style={styles.summaryLabelText}>Avg. Efficiency</Text>
            </View>

            <View style={styles.summaryDivider} />

            {/* Col 4: Avg. Price */}
            <View style={styles.summaryCol}>
              <View style={[styles.summaryIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="cash-outline" size={14} color="#C084FC" />
              </View>
              <Text style={styles.summaryValueText}>₹97.90/L</Text>
              <Text style={styles.summaryLabelText}>Avg. Price</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* PERIOD SELECTOR (Segmented Glass Control)                     */}
        {/* ============================================================ */}
        <View style={styles.periodSelectorContainer}>
          {PERIODS.map((period) => {
            const isSelected = selectedPeriod === period;
            return (
              <TouchableOpacity
                key={period}
                style={[styles.periodTab, isSelected && styles.periodTabSelected]}
                onPress={() => setSelectedPeriod(period)}
                activeOpacity={0.7}
              >
                <Text style={[styles.periodTabText, isSelected && styles.periodTabTextSelected]}>
                  {period}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* TWO-COLUMN SECTION: Analytics (Fuel Efficiency + Fuel Cost)  */}
        {/* ============================================================ */}
        <View style={styles.twoColumnRow}>
          {/* Left: Fuel Efficiency Card with Neon Line Chart */}
          <View style={styles.columnBlock}>
            <View style={styles.analyticsGlassCard}>
              <View style={styles.analyticsHeaderRow}>
                <View>
                  <Text style={styles.analyticsTitle}>Fuel Efficiency</Text>
                  <Text style={styles.analyticsSub}>Average km/L</Text>
                  <Text style={styles.analyticsMainValue}>14.8 km/L</Text>
                </View>
                <Text style={styles.efficiencyTrendText}>↑ 3.2% vs last month</Text>
              </View>

              {/* Svg Line Chart */}
              <View style={styles.chartWrapper}>
                <Svg width="100%" height={90} viewBox="0 0 150 90">
                  {/* Grid Lines */}
                  <Line x1="20" y1="18" x2="145" y2="18" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <Line x1="20" y1="42" x2="145" y2="42" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <Line x1="20" y1="66" x2="145" y2="66" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

                  {/* Y Axis Labels */}
                  <G>
                    <Svg width="20" height="90">
                      {/* Using circle node points coordinates:
                          Aug 02 (x:30, y:60) -> 14.2
                          Aug 08 (x:55, y:46) -> 14.7
                          Aug 12 (x:80, y:26) -> 15.1
                          Aug 18 (x:105, y:52) -> 14.5
                          Aug 24 (x:135, y:36) -> 14.9
                      */}
                    </Svg>
                  </G>

                  {/* Cyan Glowing Line */}
                  <Polyline
                    points="30,60 55,46 80,26 105,52 135,36"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.5"
                  />

                  {/* Glowing Node Dots */}
                  <Circle cx="30" cy="60" r="3.5" fill="#22D3EE" />
                  <Circle cx="55" cy="46" r="3.5" fill="#22D3EE" />
                  <Circle cx="80" cy="26" r="4.5" fill="#38BDF8" />
                  <Circle cx="105" cy="52" r="3.5" fill="#22D3EE" />
                  <Circle cx="135" cy="36" r="3.5" fill="#22D3EE" />
                </Svg>

                {/* X Labels */}
                <View style={styles.chartXLabelsRow}>
                  <Text style={styles.chartXLabel}>Aug 02</Text>
                  <Text style={styles.chartXLabel}>Aug 08</Text>
                  <Text style={styles.chartXLabel}>Aug 12</Text>
                  <Text style={styles.chartXLabel}>Aug 18</Text>
                  <Text style={styles.chartXLabel}>Aug 24</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Right: Fuel Cost Card with Neon Bar Chart */}
          <View style={styles.columnBlock}>
            <View style={styles.analyticsGlassCard}>
              <View style={styles.analyticsHeaderRow}>
                <View>
                  <Text style={styles.analyticsTitle}>Fuel Cost</Text>
                  <Text style={styles.analyticsMainValue}>₹8,420</Text>
                  <Text style={styles.analyticsSub}>This month</Text>
                </View>
                <TouchableOpacity onPress={() => showToast('Cost options', 'info')}>
                  <Ionicons name="ellipsis-vertical" size={15} color="#94A3B8" />
                </TouchableOpacity>
              </View>

              {/* Bar Chart Container */}
              <View style={styles.barChartContainer}>
                {/* Bar 1 */}
                <View style={styles.barCol}>
                  <Text style={styles.barValueText}>₹1,920</Text>
                  <View style={[styles.barStick, { height: 38 }]} />
                  <Text style={styles.barXText}>Aug 02</Text>
                </View>
                {/* Bar 2 */}
                <View style={styles.barCol}>
                  <Text style={styles.barValueText}>₹1,740</Text>
                  <View style={[styles.barStick, { height: 32 }]} />
                  <Text style={styles.barXText}>Aug 08</Text>
                </View>
                {/* Bar 3 */}
                <View style={styles.barCol}>
                  <Text style={styles.barValueText}>₹1,980</Text>
                  <View style={[styles.barStick, { height: 42 }]} />
                  <Text style={styles.barXText}>Aug 12</Text>
                </View>
                {/* Bar 4 */}
                <View style={styles.barCol}>
                  <Text style={styles.barValueText}>₹1,360</Text>
                  <View style={[styles.barStick, { height: 26 }]} />
                  <Text style={styles.barXText}>Aug 18</Text>
                </View>
                {/* Bar 5 */}
                <View style={styles.barCol}>
                  <Text style={styles.barValueText}>₹1,420</Text>
                  <View style={[styles.barStick, { height: 28 }]} />
                  <Text style={styles.barXText}>Aug 24</Text>
                </View>
              </View>

              {/* Bottom Metrics */}
              <View style={styles.costBottomMetricsRow}>
                <View style={styles.costMetricItem}>
                  <Ionicons name="water-outline" size={12} color="#38BDF8" style={{ marginRight: 3 }} />
                  <View>
                    <Text style={styles.costMetricVal}>86 L</Text>
                    <Text style={styles.costMetricLbl}>Fuel Filled</Text>
                  </View>
                </View>

                <View style={styles.costMetricDivider} />

                <View style={styles.costMetricItem}>
                  <Ionicons name="cash-outline" size={12} color="#C084FC" style={{ marginRight: 3 }} />
                  <View>
                    <Text style={styles.costMetricVal}>₹97.90/L</Text>
                    <Text style={styles.costMetricLbl}>Average Price</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SEARCH + FILTER ROW                                          */}
        {/* ============================================================ */}
        <View style={styles.searchFilterRow}>
          {/* Search Field */}
          <View style={styles.searchFieldContainer}>
            <Ionicons name="search-outline" size={16} color="#94A3B8" style={{ marginRight: 6 }} />
            <TextInput
              style={styles.searchTextInput}
              placeholder="Search fuel records..."
              placeholderTextColor="#64748B"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Ionicons name="close-circle" size={14} color="#94A3B8" />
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

        {/* ============================================================ */}
        {/* FUEL HISTORY LIST HEADER                                     */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>Fuel History</Text>
          <Text style={styles.entriesCountText}>{filteredRecords.length} entries</Text>
        </View>

        {/* ============================================================ */}
        {/* FUEL HISTORY CONTINUOUS TABLE / CARD                         */}
        {/* ============================================================ */}
        <View style={styles.historyContinuousCard}>
          {filteredRecords.map((rec, index) => {
            const isLast = index === filteredRecords.length - 1;
            return (
              <View key={rec.id}>
                <TouchableOpacity
                  style={styles.historyTableRow}
                  onPress={() => setSelectedRecord(rec)}
                  activeOpacity={0.7}
                >
                  {/* Circular Icon */}
                  <View style={styles.historyIconBadge}>
                    <Ionicons name="water" size={13} color="#22D3EE" />
                  </View>

                  {/* Col 1: Date & Station */}
                  <View style={styles.historyColStation}>
                    <Text style={styles.historyDateText}>{rec.date}</Text>
                    <Text style={styles.historyStationText} numberOfLines={1}>
                      {rec.station}
                    </Text>
                  </View>

                  {/* Col 2: Quantity */}
                  <View style={styles.historyColQty}>
                    <Text style={styles.historyValueText}>{rec.quantity}</Text>
                    <Text style={styles.historySubText}>Quantity</Text>
                  </View>

                  {/* Col 3: Amount */}
                  <View style={styles.historyColAmt}>
                    <Text style={styles.historyValueText}>{rec.amount}</Text>
                    <Text style={styles.historySubText}>Amount</Text>
                  </View>

                  {/* Col 4: Price */}
                  <View style={styles.historyColPrice}>
                    <Text style={styles.historyValueText}>{rec.pricePerLitre}</Text>
                    <Text style={styles.historySubText}>Price</Text>
                  </View>

                  {/* Col 5: Efficiency */}
                  <View style={styles.historyColEff}>
                    <Text style={styles.historyEffText}>{rec.efficiency}</Text>
                    <Text style={styles.historySubText}>Efficiency</Text>
                  </View>

                  {/* Chevron */}
                  <Ionicons name="chevron-forward" size={14} color="#64748B" />
                </TouchableOpacity>

                {!isLast && <View style={styles.historyDivider} />}
              </View>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* TWO-COLUMN SECTION: Latest Refueling + Fuel Statistics       */}
        {/* ============================================================ */}
        <View style={styles.twoColumnRow}>
          {/* Left: Latest Refueling */}
          <View style={styles.columnBlock}>
            <TouchableOpacity
              style={styles.compactGlassCard}
              onPress={() => setSelectedRecord(records[0])}
              activeOpacity={0.8}
            >
              <View style={styles.miniHeaderRow}>
                <Ionicons name="water-outline" size={14} color="#38BDF8" style={{ marginRight: 4 }} />
                <Text style={styles.miniCardTitle}>Latest Refueling</Text>
              </View>

              <View style={styles.miniContentRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.miniDateText}>Aug 24, 2025</Text>
                  <Text style={styles.miniHighlightText}>42 L • ₹4,061</Text>
                  <Text style={styles.miniStationText}>Shell Petrol Pump</Text>
                </View>

                <View style={styles.miniArrowCircle}>
                  <Ionicons name="chevron-forward" size={14} color="#38BDF8" />
                </View>
              </View>
            </TouchableOpacity>
          </View>

          {/* Right: Fuel Statistics */}
          <View style={styles.columnBlock}>
            <TouchableOpacity
              style={styles.compactGlassCard}
              onPress={() => navigation.navigate('VehicleAnalytics')}
              activeOpacity={0.8}
            >
              <View style={styles.miniHeaderRow}>
                <Ionicons name="bar-chart-outline" size={14} color="#38BDF8" style={{ marginRight: 4 }} />
                <Text style={styles.miniCardTitle}>Fuel Statistics</Text>
              </View>

              <View style={styles.miniContentRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.miniDateText}>Best Efficiency</Text>
                  <Text style={[styles.miniHighlightText, { color: '#34D399' }]}>15.1 km/L</Text>
                  <Text style={styles.miniStationText}>on Aug 12, 2025</Text>
                </View>

                <View style={styles.miniArrowCircle}>
                  <Ionicons name="chevron-forward" size={14} color="#38BDF8" />
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: Quick Actions                                       */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionHeaderTitle}>Quick Actions</Text>

          <View style={styles.quickActionsGrid}>
            {/* Action 1: Add Fuel */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => showToast('Add fuel log form', 'info')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="water" size={16} color="#22D3EE" />
              </View>
              <Text style={styles.quickActionText}>Add Fuel</Text>
            </TouchableOpacity>

            {/* Action 2: Analytics */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => navigation.navigate('VehicleAnalytics')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                <Ionicons name="pie-chart-outline" size={16} color="#F59E0B" />
              </View>
              <Text style={styles.quickActionText}>Analytics</Text>
            </TouchableOpacity>

            {/* Action 3: Export Report */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => showToast('Fuel report exported to PDF', 'success')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="download-outline" size={16} color="#C084FC" />
              </View>
              <Text style={styles.quickActionText}>Export Report</Text>
            </TouchableOpacity>

            {/* Action 4: Reminders */}
            <TouchableOpacity
              style={styles.quickActionTile}
              onPress={() => showToast('Fuel reminders enabled', 'info')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="calendar-outline" size={16} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionText}>Reminders</Text>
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
          <View style={styles.filterSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalSheetTitle}>Filter Fuel History</Text>

            {FILTER_OPTIONS.map((opt) => (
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
      {/* FUEL RECORD DETAIL SHEET MODAL                               */}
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
          <View style={styles.detailSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalSheetTitle}>Fuel Entry Details</Text>

            {selectedRecord && (
              <View style={styles.detailCard}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Date</Text>
                  <Text style={styles.detailValue}>{selectedRecord.date}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Fuel Station</Text>
                  <Text style={styles.detailValue}>{selectedRecord.station}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Quantity</Text>
                  <Text style={styles.detailValue}>{selectedRecord.quantity}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Amount</Text>
                  <Text style={styles.detailValue}>{selectedRecord.amount}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Price / Litre</Text>
                  <Text style={styles.detailValue}>{selectedRecord.pricePerLitre}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Odometer</Text>
                  <Text style={styles.detailValue}>{selectedRecord.odometer}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Efficiency</Text>
                  <Text style={[styles.detailValue, { color: '#34D399' }]}>
                    {selectedRecord.efficiency}
                  </Text>
                </View>

                {/* Actions */}
                <View style={styles.detailActionsRow}>
                  <TouchableOpacity
                    style={styles.detailEditBtn}
                    onPress={() => {
                      setSelectedRecord(null);
                      showToast('Edit fuel entry', 'info');
                    }}
                  >
                    <Ionicons name="pencil-outline" size={16} color="#38BDF8" style={{ marginRight: 6 }} />
                    <Text style={styles.detailEditBtnText}>Edit</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.detailDeleteBtn}
                    onPress={() => handleDeleteRecord(selectedRecord.id)}
                  >
                    <Ionicons name="trash-outline" size={16} color="#F87171" style={{ marginRight: 6 }} />
                    <Text style={styles.detailDeleteBtnText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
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
    marginBottom: 12,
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
  fuelBadgeContainer: {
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
    fontSize: 21,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#9CA6B8',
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
  contextCarImage: {
    width: 72,
    height: 52,
    borderRadius: 10,
    marginRight: 10,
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
  contextFuelCol: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  contextFuelIconBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  contextFuelLabel: {
    fontSize: 9,
    color: '#9CA6B8',
  },
  contextFuelValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  contextFuelTrack: {
    height: 3,
    width: 44,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 1.5,
    overflow: 'hidden',
    marginTop: 2,
  },
  contextFuelFill: {
    height: '100%',
    backgroundColor: '#38BDF8',
  },

  /* Fuel Summary (4 Columns) */
  summaryCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 10,
    marginBottom: 12,
  },
  summarySectionTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryIconBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 3,
  },
  summaryValueText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 1,
  },
  summaryLabelText: {
    fontSize: 9.5,
    color: '#9CA6B8',
    textAlign: 'center',
  },
  summaryDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },

  /* Period Selector */
  periodSelectorContainer: {
    flexDirection: 'row',
    borderRadius: 12,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 3,
    marginBottom: 12,
  },
  periodTab: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
  },
  periodTabSelected: {
    backgroundColor: 'rgba(8, 28, 54, 0.85)',
    borderWidth: 1,
    borderColor: '#38BDF8',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 6,
    elevation: 3,
  },
  periodTabText: {
    fontSize: 11.5,
    color: '#CBD5E1',
    fontWeight: '500',
  },
  periodTabTextSelected: {
    color: '#38BDF8',
    fontWeight: '600',
  },

  /* Analytics Two Column Section */
  twoColumnRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
    alignItems: 'stretch',
  },
  columnBlock: {
    flex: 1,
  },
  analyticsGlassCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  analyticsHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  analyticsTitle: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  analyticsSub: {
    fontSize: 9.5,
    color: '#9CA6B8',
  },
  analyticsMainValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F5F7FF',
    marginTop: 2,
  },
  efficiencyTrendText: {
    fontSize: 9,
    fontWeight: '600',
    color: '#34D399',
  },
  chartWrapper: {
    marginVertical: 2,
  },
  chartXLabelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  chartXLabel: {
    fontSize: 7.5,
    color: '#94A3B8',
  },

  /* Bar Chart */
  barChartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 60,
    marginVertical: 4,
  },
  barCol: {
    alignItems: 'center',
    flex: 1,
  },
  barValueText: {
    fontSize: 7.5,
    color: '#94A3B8',
    marginBottom: 2,
  },
  barStick: {
    width: 14,
    borderRadius: 3,
    backgroundColor: '#22D3EE',
  },
  barXText: {
    fontSize: 7.5,
    color: '#94A3B8',
    marginTop: 2,
  },
  costBottomMetricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.06)',
    paddingTop: 6,
    marginTop: 4,
  },
  costMetricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  costMetricVal: {
    fontSize: 10,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  costMetricLbl: {
    fontSize: 8,
    color: '#9CA6B8',
  },
  costMetricDivider: {
    width: 1,
    height: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginHorizontal: 4,
  },

  /* Search + Filter Row */
  searchFilterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  searchFieldContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 10,
    height: 40,
  },
  searchTextInput: {
    flex: 1,
    color: '#F5F7FF',
    fontSize: 12.5,
    paddingVertical: 0,
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 12,
    height: 40,
  },
  filterBtnText: {
    fontSize: 12,
    color: '#F5F7FF',
    fontWeight: '500',
    marginRight: 4,
  },
  filterBadgePill: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#38BDF8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterBadgeText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#020409',
  },

  /* Fuel History Header */
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionHeaderTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  entriesCountText: {
    fontSize: 12,
    color: '#38BDF8',
    fontWeight: '500',
  },

  /* Continuous History Table */
  historyContinuousCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 12,
  },
  historyTableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
  },
  historyIconBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  historyColStation: {
    flex: 1.4,
  },
  historyDateText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  historyStationText: {
    fontSize: 8.5,
    color: '#9CA6B8',
  },
  historyColQty: {
    flex: 0.9,
    alignItems: 'center',
  },
  historyColAmt: {
    flex: 1,
    alignItems: 'center',
  },
  historyColPrice: {
    flex: 1.1,
    alignItems: 'center',
  },
  historyColEff: {
    flex: 1.1,
    alignItems: 'flex-end',
    marginRight: 4,
  },
  historyValueText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  historySubText: {
    fontSize: 7.5,
    color: '#94A3B8',
  },
  historyEffText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#34D399',
  },
  historyDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },

  /* Mini Cards */
  compactGlassCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 10,
    flex: 1,
  },
  miniHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  miniCardTitle: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  miniContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  miniDateText: {
    fontSize: 9.5,
    color: '#9CA6B8',
  },
  miniHighlightText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#F5F7FF',
    marginVertical: 1,
  },
  miniStationText: {
    fontSize: 8.5,
    color: '#CBD5E1',
  },
  miniArrowCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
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

  /* Modal Sheets */
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  filterSheet: {
    backgroundColor: '#0B132B',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
  },
  detailSheet: {
    backgroundColor: '#0B132B',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 36,
  },
  modalHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignSelf: 'center',
    marginBottom: 14,
  },
  modalSheetTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F5F7FF',
    marginBottom: 12,
  },
  filterOptionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  filterOptionText: {
    fontSize: 14.5,
    color: '#CBD5E1',
  },
  detailCard: {
    marginTop: 4,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.06)',
  },
  detailLabel: {
    fontSize: 12.5,
    color: '#9CA6B8',
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  detailActionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  detailEditBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    borderWidth: 1,
    borderColor: '#38BDF8',
    borderRadius: 12,
    paddingVertical: 10,
  },
  detailEditBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#38BDF8',
  },
  detailDeleteBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(248, 113, 113, 0.15)',
    borderWidth: 1,
    borderColor: '#F87171',
    borderRadius: 12,
    paddingVertical: 10,
  },
  detailDeleteBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F87171',
  },
});
