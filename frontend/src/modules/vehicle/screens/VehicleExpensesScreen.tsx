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
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Svg, {
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Rect,
  Path,
  Circle,
  Line,
  G,
} from 'react-native-svg';

import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

// Reference image for Toyota Camry matching UI-26 through UI-34
const CAMRY_IMAGE =
  'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&auto=format&fit=crop&q=80';

export interface IExpenseRecord {
  id: string;
  title: string;
  category: 'Fuel' | 'Service' | 'Repairs' | 'Other' | 'Insurance';
  date: string;
  vendor: string;
  amount: number;
  amountFormatted: string;
  odometer?: string;
  notes?: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  badgeBg: string;
  badgeBorder: string;
  pillBg: string;
  pillText: string;
  pillTextColor: string;
}

const INITIAL_EXPENSES: IExpenseRecord[] = [
  {
    id: 'exp_1',
    title: 'Fuel Filled',
    category: 'Fuel',
    date: 'Aug 24, 2025',
    vendor: 'Shell Petrol Pump',
    amount: 4061,
    amountFormatted: '₹4,061',
    odometer: '24,580 km',
    notes: '42.3 Liters • Premium Unleaded',
    icon: 'water',
    iconColor: '#22D3EE',
    badgeBg: 'rgba(34, 211, 238, 0.15)',
    badgeBorder: 'rgba(34, 211, 238, 0.35)',
    pillBg: 'rgba(34, 211, 238, 0.15)',
    pillText: 'Fuel',
    pillTextColor: '#22D3EE',
  },
  {
    id: 'exp_2',
    title: 'Oil Change & Filter',
    category: 'Service',
    date: 'Aug 22, 2025',
    vendor: 'Toyota Service Center',
    amount: 3200,
    amountFormatted: '₹3,200',
    odometer: '24,500 km',
    notes: 'Full synthetic 0W-20 + OEM oil filter',
    icon: 'construct',
    iconColor: '#FB923C',
    badgeBg: 'rgba(251, 146, 60, 0.15)',
    badgeBorder: 'rgba(251, 146, 60, 0.35)',
    pillBg: 'rgba(251, 146, 60, 0.15)',
    pillText: 'Service',
    pillTextColor: '#FB923C',
  },
  {
    id: 'exp_3',
    title: 'Brake Pad Replacement',
    category: 'Service',
    date: 'Aug 10, 2025',
    vendor: 'Toyota Service Center',
    amount: 5800,
    amountFormatted: '₹5,800',
    odometer: '24,120 km',
    notes: 'Front ceramic pads replaced and rotor resurfaced',
    icon: 'disc',
    iconColor: '#FB923C',
    badgeBg: 'rgba(251, 146, 60, 0.15)',
    badgeBorder: 'rgba(251, 146, 60, 0.35)',
    pillBg: 'rgba(251, 146, 60, 0.15)',
    pillText: 'Service',
    pillTextColor: '#FB923C',
  },
  {
    id: 'exp_4',
    title: 'Fuel Filled',
    category: 'Fuel',
    date: 'Aug 18, 2025',
    vendor: 'IndianOil',
    amount: 4180,
    amountFormatted: '₹4,180',
    odometer: '24,250 km',
    notes: '43.5 Liters • XP95 Petrol',
    icon: 'water',
    iconColor: '#22D3EE',
    badgeBg: 'rgba(34, 211, 238, 0.15)',
    badgeBorder: 'rgba(34, 211, 238, 0.35)',
    pillBg: 'rgba(34, 211, 238, 0.15)',
    pillText: 'Fuel',
    pillTextColor: '#22D3EE',
  },
  {
    id: 'exp_5',
    title: 'Front Bumper Repair',
    category: 'Repairs',
    date: 'Jul 18, 2025',
    vendor: 'AutoCare Workshop',
    amount: 4250,
    amountFormatted: '₹4,250',
    odometer: '23,800 km',
    notes: 'Minor scratch touch-up and clear coat buffing',
    icon: 'hammer',
    iconColor: '#C084FC',
    badgeBg: 'rgba(192, 132, 252, 0.15)',
    badgeBorder: 'rgba(192, 132, 252, 0.35)',
    pillBg: 'rgba(192, 132, 252, 0.15)',
    pillText: 'Repair',
    pillTextColor: '#C084FC',
  },
  {
    id: 'exp_6',
    title: 'Insurance Premium',
    category: 'Other',
    date: 'Aug 24, 2025',
    vendor: 'Toyota Insurance',
    amount: 3080,
    amountFormatted: '₹3,080',
    odometer: '24,580 km',
    notes: 'Add-on zero depreciation rider installment',
    icon: 'document-text',
    iconColor: '#38BDF8',
    badgeBg: 'rgba(56, 189, 248, 0.15)',
    badgeBorder: 'rgba(56, 189, 248, 0.35)',
    pillBg: 'rgba(56, 189, 248, 0.15)',
    pillText: 'Other',
    pillTextColor: '#38BDF8',
  },
];

const FILTER_CHIPS = ['All', 'Fuel', 'Service', 'Repairs', 'Other'] as const;
const PERIOD_TABS = ['Week', 'Month', '6 Months', 'Year'] as const;

export function VehicleExpensesScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const showToast = useToastStore((s) => s.showToast);

  // States
  const [selectedPeriod, setSelectedPeriod] = useState<string>('Month');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [expenses, setExpenses] = useState<IExpenseRecord[]>(INITIAL_EXPENSES);

  // Modals
  const [selectedExpense, setSelectedExpense] = useState<IExpenseRecord | null>(null);
  const [addExpenseModalVisible, setAddExpenseModalVisible] = useState(false);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [reportModalVisible, setReportModalVisible] = useState(false);
  const [budgetModalVisible, setBudgetModalVisible] = useState(false);

  // Form State for Add Expense
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Fuel' | 'Service' | 'Repairs' | 'Other'>('Fuel');
  const [newAmount, setNewAmount] = useState('');
  const [newVendor, setNewVendor] = useState('');
  const [newOdometer, setNewOdometer] = useState('24,580 km');
  const [newNotes, setNewNotes] = useState('');

  // Filter Bottom Sheet selections
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [filterTimeframe, setFilterTimeframe] = useState<string>('Month');

  // Filtered Expense list
  const filteredExpenses = useMemo(() => {
    return expenses.filter((exp) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        q === '' ||
        exp.title.toLowerCase().includes(q) ||
        exp.vendor.toLowerCase().includes(q) ||
        exp.category.toLowerCase().includes(q) ||
        exp.amountFormatted.toLowerCase().includes(q);

      if (!matchesQuery) return false;

      if (activeFilter === 'All') return true;
      if (activeFilter === 'Fuel') return exp.category === 'Fuel';
      if (activeFilter === 'Service') return exp.category === 'Service';
      if (activeFilter === 'Repairs') return exp.category === 'Repairs';
      if (activeFilter === 'Other') return exp.category === 'Other' || exp.category === 'Insurance';

      return true;
    });
  }, [expenses, searchQuery, activeFilter]);

  // Handle Add Expense Submit
  const handleAddExpense = () => {
    if (!newTitle.trim()) {
      showToast('Please enter an expense title', 'warning');
      return;
    }
    const parsedAmount = parseFloat(newAmount.replace(/[^0-9.]/g, '')) || 0;
    if (parsedAmount <= 0) {
      showToast('Please enter a valid amount', 'warning');
      return;
    }

    let icon: keyof typeof Ionicons.glyphMap = 'wallet';
    let iconColor = '#38BDF8';
    let badgeBg = 'rgba(56, 189, 248, 0.15)';
    let badgeBorder = 'rgba(56, 189, 248, 0.35)';
    let pillBg = 'rgba(56, 189, 248, 0.15)';
    let pillTextColor = '#38BDF8';

    if (newCategory === 'Fuel') {
      icon = 'water';
      iconColor = '#22D3EE';
      badgeBg = 'rgba(34, 211, 238, 0.15)';
      badgeBorder = 'rgba(34, 211, 238, 0.35)';
      pillBg = 'rgba(34, 211, 238, 0.15)';
      pillTextColor = '#22D3EE';
    } else if (newCategory === 'Service') {
      icon = 'construct';
      iconColor = '#FB923C';
      badgeBg = 'rgba(251, 146, 60, 0.15)';
      badgeBorder = 'rgba(251, 146, 60, 0.35)';
      pillBg = 'rgba(251, 146, 60, 0.15)';
      pillTextColor = '#FB923C';
    } else if (newCategory === 'Repairs') {
      icon = 'hammer';
      iconColor = '#C084FC';
      badgeBg = 'rgba(192, 132, 252, 0.15)';
      badgeBorder = 'rgba(192, 132, 252, 0.35)';
      pillBg = 'rgba(192, 132, 252, 0.15)';
      pillTextColor = '#C084FC';
    }

    const newRecord: IExpenseRecord = {
      id: `exp_${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      date: 'Aug 27, 2025',
      vendor: newVendor.trim() || 'Toyota Authorized',
      amount: parsedAmount,
      amountFormatted: `₹${parsedAmount.toLocaleString('en-IN')}`,
      odometer: newOdometer || '24,580 km',
      notes: newNotes.trim() || 'Standard vehicle expense log',
      icon,
      iconColor,
      badgeBg,
      badgeBorder,
      pillBg,
      pillText: newCategory,
      pillTextColor,
    };

    setExpenses([newRecord, ...expenses]);
    setNewTitle('');
    setNewAmount('');
    setNewVendor('');
    setNewNotes('');
    setAddExpenseModalVisible(false);
    showToast('Expense recorded successfully!', 'success');
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter((e) => e.id !== id));
    setSelectedExpense(null);
    showToast('Expense deleted', 'info');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* =====================================================================
          ATMOSPHERIC LIGHTING & NEON GLOW (Deep Obsidian Canvas #020409)
      ====================================================================== */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={440}>
          <Defs>
            <SvgLinearGradient id="expAmbientGlow" x1="0.80" y1="0" x2="0.95" y2="0.90">
              <Stop offset="0%" stopColor="#38BDF8" stopOpacity="0.32" />
              <Stop offset="35%" stopColor="#6366F1" stopOpacity="0.20" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
            <SvgLinearGradient id="expStreak" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
              <Stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={440} fill="url(#expAmbientGlow)" />
          <Line x1="120" y1="0" x2="380" y2="260" stroke="url(#expStreak)" strokeWidth="1.5" strokeDasharray="6 8" />
        </Svg>
      </View>

      {/* =====================================================================
          MAIN SCROLLABLE CONTENT
      ====================================================================== */}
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
        {/* 1. HEADER: Back Button + Neon Cyan Wallet + Title + (+)       */}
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

          {/* Center Title & Neon Cyan Wallet Badge */}
          <View style={styles.headerCenterRow}>
            <View style={styles.cyanWalletBadge}>
              <Ionicons name="wallet" size={20} color="#22D3EE" />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Vehicle Expenses</Text>
              <Text style={styles.headerSubtitle}>
                Toyota Camry <Text style={{ color: '#22D3EE' }}>•</Text> 2024
              </Text>
            </View>
          </View>

          {/* Add (+) Action Button */}
          <TouchableOpacity
            style={[styles.headerSquareBtn, styles.headerAddBtn]}
            onPress={() => setAddExpenseModalVisible(true)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add vehicle expense"
          >
            <Ionicons name="add" size={22} color="#38BDF8" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* 2. TOYOTA CAMRY CONTEXT CARD                                  */}
        {/* ============================================================ */}
        <View style={styles.vehicleContextCard}>
          {/* Left: Camry Night Visual */}
          <View style={styles.camryImageWrapper}>
            <Image
              source={{ uri: CAMRY_IMAGE }}
              style={styles.camryImage}
              resizeMode="cover"
            />
            {/* Soft dark gradient edge blend */}
            <View style={styles.camryImageOverlay} />
          </View>

          {/* Center: Specs & Primary Pill */}
          <View style={styles.vehicleContextCenter}>
            <Text style={styles.vehicleContextTitle}>Toyota Camry</Text>
            <Text style={styles.vehicleContextSpecs}>2024 • Petrol • Automatic</Text>
            <View style={styles.primaryPill}>
              <Text style={styles.primaryPillText}>Primary</Text>
            </View>
          </View>

          {/* Right: Wallet Badge & This Month Cost */}
          <View style={styles.vehicleContextRight}>
            <View style={styles.contextWalletBadge}>
              <Ionicons name="wallet" size={16} color="#22D3EE" />
            </View>
            <Text style={styles.contextAmountText}>₹18,750</Text>
            <Text style={styles.contextThisMonthLabel}>This Month</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 3. EXPENSE OVERVIEW (4 Equal Columns)                         */}
        {/* ============================================================ */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewSectionTitle}>Expense Overview</Text>

          <View style={styles.overviewMetricsRow}>
            {/* Col 1: ₹18,750 This Month (Blue) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)', borderColor: 'rgba(56, 189, 248, 0.35)' }]}>
                <Ionicons name="wallet-outline" size={16} color="#38BDF8" />
              </View>
              <Text style={styles.overviewMetricValue}>₹18,750</Text>
              <Text style={styles.overviewMetricLabel}>This Month</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 2: ₹8,420 Fuel (Cyan) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(34, 211, 238, 0.15)', borderColor: 'rgba(34, 211, 238, 0.35)' }]}>
                <Ionicons name="water" size={16} color="#22D3EE" />
              </View>
              <Text style={styles.overviewMetricValue}>₹8,420</Text>
              <Text style={styles.overviewMetricLabel}>Fuel</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 3: ₹7,250 Service & Repairs (Orange) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(251, 146, 60, 0.15)', borderColor: 'rgba(251, 146, 60, 0.35)' }]}>
                <Ionicons name="construct" size={16} color="#FB923C" />
              </View>
              <Text style={styles.overviewMetricValue}>₹7,250</Text>
              <Text style={styles.overviewMetricLabel}>Service & Repairs</Text>
            </View>

            <View style={styles.overviewDivider} />

            {/* Col 4: ₹3,080 Other (Purple) */}
            <View style={styles.overviewMetricCol}>
              <View style={[styles.overviewIconBadge, { backgroundColor: 'rgba(192, 132, 252, 0.15)', borderColor: 'rgba(192, 132, 252, 0.35)' }]}>
                <Ionicons name="document-text" size={16} color="#C084FC" />
              </View>
              <Text style={styles.overviewMetricValue}>₹3,080</Text>
              <Text style={styles.overviewMetricLabel}>Other</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 4. TOTAL VEHICLE COST HERO CARD                               */}
        {/* ============================================================ */}
        <View style={styles.totalCostHeroCard}>
          <View style={styles.totalCostTopRow}>
            {/* Left: Total Amount & Subtitle */}
            <View style={{ flex: 1 }}>
              <Text style={styles.totalCostHeading}>Total Vehicle Cost</Text>
              <Text style={styles.totalCostAmount}>₹1,42,850</Text>
              <Text style={styles.totalCostSubtitle}>Total spent this year</Text>
            </View>

            {/* Right: Glowing Circular Wallet Badge + Car Wireframe */}
            <View style={styles.heroRightVisualBox}>
              <View style={styles.heroWalletCircleGlow}>
                <Ionicons name="wallet" size={20} color="#38BDF8" />
              </View>
              <View style={styles.carWireframeWatermark}>
                <Ionicons name="car-sport-outline" size={44} color="rgba(56, 189, 248, 0.18)" />
              </View>
            </View>
          </View>

          {/* Lower Stats Row */}
          <View style={styles.totalCostStatsRow}>
            <Text style={styles.monthlyAverageText}>₹11,904 <Text style={styles.statMuted}>/ month average</Text></Text>
            <View style={styles.growthBadgeRow}>
              <Text style={styles.growthBadgeText}>↑ 8.4% vs last year</Text>
            </View>
          </View>

          {/* Progress Analytics Line */}
          <View style={styles.totalCostProgressBarTrack}>
            <View style={styles.totalCostProgressBarFill} />
          </View>

          {/* Bottom Link: View Full Report */}
          <View style={styles.totalCostBottomRow}>
            <Text style={styles.progressThisYearLabel}>Progress this year</Text>
            <TouchableOpacity
              onPress={() => setReportModalVisible(true)}
              activeOpacity={0.7}
              style={styles.viewFullReportBtn}
            >
              <Text style={styles.viewFullReportText}>View Full Report →</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 5. PERIOD SELECTOR (Segmented Glass Control)                  */}
        {/* ============================================================ */}
        <View style={styles.periodSelectorContainer}>
          {PERIOD_TABS.map((period) => {
            const isActive = selectedPeriod === period;
            return (
              <TouchableOpacity
                key={period}
                style={[
                  styles.periodTab,
                  isActive && styles.periodTabActive,
                ]}
                onPress={() => setSelectedPeriod(period)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.periodTabText,
                    isActive && styles.periodTabTextActive,
                  ]}
                >
                  {period}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* ============================================================ */}
        {/* 6. ANALYTICS SECTION (Two Balanced Columns)                   */}
        {/* ============================================================ */}
        <View style={styles.analyticsTwoColRow}>
          {/* Left Column: Expense Trend (Line Chart) */}
          <View style={styles.analyticsColCard}>
            <Text style={styles.analyticsColTitle}>Expense Trend</Text>
            <Text style={styles.analyticsColAmount}>₹18,750</Text>
            <Text style={styles.analyticsColSub}>This Month</Text>

            {/* Neon SVG Line Chart */}
            <View style={styles.chartContainer}>
              <Svg width="100%" height={92} viewBox="0 0 160 85">
                <Defs>
                  <SvgLinearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0%" stopColor="#22D3EE" stopOpacity="0.45" />
                    <Stop offset="100%" stopColor="#22D3EE" stopOpacity="0.0" />
                  </SvgLinearGradient>
                </Defs>

                {/* Horizontal Grid lines */}
                <Line x1="18" y1="12" x2="155" y2="12" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                <Line x1="18" y1="28" x2="155" y2="28" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                <Line x1="18" y1="44" x2="155" y2="44" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                <Line x1="18" y1="60" x2="155" y2="60" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

                {/* Y-axis Labels */}
                <G>
                  <Text style={styles.svgAxisLabelY20}>20K</Text>
                  <Text style={styles.svgAxisLabelY15}>15K</Text>
                  <Text style={styles.svgAxisLabelY10}>10K</Text>
                  <Text style={styles.svgAxisLabelY5}>5K</Text>
                  <Text style={styles.svgAxisLabelY0}>0</Text>
                </G>

                {/* Gradient Area Fill */}
                <Path
                  d="M 22 55 Q 38 52, 54 36 T 86 52 T 118 30 T 150 42 L 150 68 L 22 68 Z"
                  fill="url(#lineGrad)"
                />

                {/* Glowing Smooth Wave Path */}
                <Path
                  d="M 22 55 Q 38 52, 54 36 T 86 52 T 118 30 T 150 42"
                  fill="none"
                  stroke="#22D3EE"
                  strokeWidth="2.2"
                />

                {/* Glowing Circular Data Points */}
                <Circle cx="22" cy="55" r="3" fill="#22D3EE" />
                <Circle cx="54" cy="36" r="3.5" fill="#38BDF8" />
                <Circle cx="86" cy="52" r="3" fill="#22D3EE" />
                <Circle cx="118" cy="30" r="3.5" fill="#38BDF8" />
                <Circle cx="150" cy="42" r="3" fill="#22D3EE" />
              </Svg>

              {/* X-axis Dates Row */}
              <View style={styles.chartXLabelsRow}>
                <Text style={styles.chartXLabel}>Aug 02</Text>
                <Text style={styles.chartXLabel}>Aug 08</Text>
                <Text style={styles.chartXLabel}>Aug 12</Text>
                <Text style={styles.chartXLabel}>Aug 18</Text>
                <Text style={styles.chartXLabel}>Aug 24</Text>
              </View>
            </View>
          </View>

          {/* Right Column: Expense Breakdown (Donut + Legend) */}
          <View style={styles.analyticsColCard}>
            <Text style={styles.analyticsColTitle}>Expense Breakdown</Text>

            <View style={styles.donutWithLegendRow}>
              {/* Donut Chart SVG */}
              <View style={styles.donutSvgWrapper}>
                <Svg width={72} height={72} viewBox="0 0 72 72">
                  {/* Background Track */}
                  <Circle cx="36" cy="36" r="26" stroke="rgba(255,255,255,0.06)" strokeWidth="8" fill="none" />

                  {/* Arc 1: Fuel (Cyan 45%) */}
                  <Circle
                    cx="36"
                    cy="36"
                    r="26"
                    stroke="#22D3EE"
                    strokeWidth="8"
                    strokeDasharray="73 163"
                    strokeDashoffset="0"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Arc 2: Service (Orange 31%) */}
                  <Circle
                    cx="36"
                    cy="36"
                    r="26"
                    stroke="#FB923C"
                    strokeWidth="8"
                    strokeDasharray="50 163"
                    strokeDashoffset="-76"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Arc 3: Repairs (Purple 13%) */}
                  <Circle
                    cx="36"
                    cy="36"
                    r="26"
                    stroke="#C084FC"
                    strokeWidth="8"
                    strokeDasharray="22 163"
                    strokeDashoffset="-128"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Arc 4: Other (Blue 11%) */}
                  <Circle
                    cx="36"
                    cy="36"
                    r="26"
                    stroke="#38BDF8"
                    strokeWidth="8"
                    strokeDasharray="18 163"
                    strokeDashoffset="-152"
                    strokeLinecap="round"
                    fill="none"
                  />
                </Svg>
              </View>

              {/* Legend List */}
              <View style={styles.breakdownLegendCol}>
                <View style={styles.breakdownLegendItem}>
                  <View style={[styles.legendDot, { backgroundColor: '#22D3EE' }]} />
                  <Text style={styles.legendCatName}>Fuel</Text>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.legendCatAmount}>₹8,420</Text>
                    <Text style={styles.legendCatPercent}>44.9%</Text>
                  </View>
                </View>

                <View style={styles.breakdownLegendItem}>
                  <View style={[styles.legendDot, { backgroundColor: '#FB923C' }]} />
                  <Text style={styles.legendCatName}>Service</Text>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.legendCatAmount}>₹5,750</Text>
                    <Text style={styles.legendCatPercent}>30.7%</Text>
                  </View>
                </View>

                <View style={styles.breakdownLegendItem}>
                  <View style={[styles.legendDot, { backgroundColor: '#C084FC' }]} />
                  <Text style={styles.legendCatName}>Repairs</Text>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.legendCatAmount}>₹2,500</Text>
                    <Text style={styles.legendCatPercent}>13.3%</Text>
                  </View>
                </View>

                <View style={styles.breakdownLegendItem}>
                  <View style={[styles.legendDot, { backgroundColor: '#38BDF8' }]} />
                  <Text style={styles.legendCatName}>Other</Text>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.legendCatAmount}>₹2,080</Text>
                    <Text style={styles.legendCatPercent}>11.1%</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 7. SEARCH & FILTERS ROW                                      */}
        {/* ============================================================ */}
        <View style={styles.searchFilterRow}>
          {/* Glass Search Input */}
          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={18} color="#94A3B8" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search expenses..."
              placeholderTextColor="#64748B"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                onPress={() => setSearchQuery('')}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="close-circle" size={16} color="#94A3B8" />
              </TouchableOpacity>
            )}
          </View>

          {/* Filters Button with Badge (2) */}
          <TouchableOpacity
            style={styles.filterBtn}
            onPress={() => setFilterModalVisible(true)}
            activeOpacity={0.7}
          >
            <Ionicons name="funnel-outline" size={16} color="#F8FAFC" />
            <Text style={styles.filterBtnText}>Filters</Text>
            <View style={styles.filterBadgeCircle}>
              <Text style={styles.filterBadgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* 8. FILTER CHIPS (Horizontal Scrollable)                      */}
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
        {/* 9. EXPENSE HISTORY (Continuous Dark Glass Card - 6 Rows)     */}
        {/* ============================================================ */}
        <View style={styles.historySectionHeaderRow}>
          <Text style={styles.historySectionTitle}>Expense History</Text>
          <Text style={styles.historyCountText}>{filteredExpenses.length} entries</Text>
        </View>

        <View style={styles.historyContinuousCard}>
          {filteredExpenses.map((record, index) => (
            <React.Fragment key={record.id}>
              <TouchableOpacity
                style={styles.historyRowItem}
                onPress={() => setSelectedExpense(record)}
                activeOpacity={0.7}
              >
                {/* Left: Category Icon Badge */}
                <View
                  style={[
                    styles.historyIconBadge,
                    { backgroundColor: record.badgeBg, borderColor: record.badgeBorder },
                  ]}
                >
                  <Ionicons name={record.icon} size={18} color={record.iconColor} />
                </View>

                {/* Center: Title & Vendor/Date */}
                <View style={styles.historyCenterCol}>
                  <Text style={styles.historyRowTitle}>{record.title}</Text>
                  <Text style={styles.historyRowSub}>
                    {record.date} • {record.vendor}
                  </Text>
                </View>

                {/* Right: Amount + Category Pill + Chevron */}
                <View style={styles.historyRightCol}>
                  <Text style={styles.historyRowAmount}>{record.amountFormatted}</Text>
                  <View style={[styles.historyCategoryPill, { backgroundColor: record.pillBg }]}>
                    <Text style={[styles.historyCategoryPillText, { color: record.pillTextColor }]}>
                      {record.pillText}
                    </Text>
                  </View>
                </View>

                <Ionicons name="chevron-forward" size={14} color="#64748B" style={{ marginLeft: 4 }} />
              </TouchableOpacity>

              {index < filteredExpenses.length - 1 && <View style={styles.historyDivider} />}
            </React.Fragment>
          ))}
        </View>

        {/* ============================================================ */}
        {/* 10. COST CATEGORIES (Horizontal Progress Bars)               */}
        {/* ============================================================ */}
        <View style={styles.costCategoriesCard}>
          <Text style={styles.costCategoriesTitle}>Cost Categories</Text>

          {/* Row of mini indicators */}
          <View style={styles.costCategoryMiniRow}>
            <View style={styles.costCategoryItem}>
              <Text style={styles.costCategoryLabel}>Fuel <Text style={{ color: '#F8FAFC' }}>₹8,420</Text></Text>
              <Text style={styles.costCategoryPercent}>45%</Text>
            </View>
            <View style={styles.costCategoryItem}>
              <Text style={styles.costCategoryLabel}>Service <Text style={{ color: '#F8FAFC' }}>₹5,750</Text></Text>
              <Text style={styles.costCategoryPercent}>31%</Text>
            </View>
            <View style={styles.costCategoryItem}>
              <Text style={styles.costCategoryLabel}>Repairs <Text style={{ color: '#F8FAFC' }}>₹2,500</Text></Text>
              <Text style={styles.costCategoryPercent}>13%</Text>
            </View>
            <View style={styles.costCategoryItem}>
              <Text style={styles.costCategoryLabel}>Other <Text style={{ color: '#F8FAFC' }}>₹2,080</Text></Text>
              <Text style={styles.costCategoryPercent}>11%</Text>
            </View>
          </View>

          {/* Segmented Horizontal Track */}
          <View style={styles.costCategoryMultiBar}>
            <View style={[styles.multiBarSegment, { flex: 45, backgroundColor: '#22D3EE' }]} />
            <View style={[styles.multiBarSegment, { flex: 31, backgroundColor: '#FB923C' }]} />
            <View style={[styles.multiBarSegment, { flex: 13, backgroundColor: '#C084FC' }]} />
            <View style={[styles.multiBarSegment, { flex: 11, backgroundColor: '#38BDF8' }]} />
          </View>
        </View>

        {/* ============================================================ */}
        {/* 11. UPCOMING EXPENSES                                        */}
        {/* ============================================================ */}
        <View style={styles.upcomingCard}>
          <View style={styles.upcomingHeaderRow}>
            <Text style={styles.upcomingSectionTitle}>Upcoming Expenses</Text>
          </View>

          {/* 3 Compact Reminder Rows in a continuous card */}
          <View style={styles.upcomingItemsRow}>
            {/* Reminder 1: Insurance Renewal */}
            <View style={styles.upcomingItem}>
              <View style={[styles.upcomingIconCircle, { backgroundColor: 'rgba(192, 132, 252, 0.15)' }]}>
                <Ionicons name="shield-checkmark" size={14} color="#C084FC" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.upcomingTitle} numberOfLines={1}>Insurance Renewal</Text>
                <Text style={styles.upcomingSub}>₹18,500 • <Text style={{ color: '#FB923C' }}>28 days</Text></Text>
              </View>
            </View>

            <View style={styles.upcomingItemDivider} />

            {/* Reminder 2: Oil Change */}
            <View style={styles.upcomingItem}>
              <View style={[styles.upcomingIconCircle, { backgroundColor: 'rgba(251, 146, 60, 0.15)' }]}>
                <Ionicons name="construct" size={14} color="#FB923C" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.upcomingTitle} numberOfLines={1}>Oil Change</Text>
                <Text style={styles.upcomingSub}>~₹3,200 • <Text style={{ color: '#FB923C' }}>Due Soon</Text></Text>
              </View>
            </View>

            <View style={styles.upcomingItemDivider} />

            {/* Reminder 3: Tire Rotation */}
            <View style={styles.upcomingItem}>
              <View style={[styles.upcomingIconCircle, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="disc-outline" size={14} color="#38BDF8" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.upcomingTitle} numberOfLines={1}>Tire Rotation</Text>
                <Text style={styles.upcomingSub}>~₹1,500 • <Text style={{ color: '#38BDF8' }}>Upcoming</Text></Text>
              </View>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* 12. QUICK ACTIONS (4 Equal Cards)                            */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.quickActionsHeading}>Quick Actions</Text>

          <View style={styles.quickActionsRow}>
            {/* 1. Add Expense (Blue) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setAddExpenseModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="wallet-outline" size={18} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Add Expense</Text>
            </TouchableOpacity>

            {/* 2. Scan Receipt (Cyan) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => showToast('Receipt scanner initialized via AI Camera', 'info')}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(34, 211, 238, 0.15)' }]}>
                <Ionicons name="receipt-outline" size={18} color="#22D3EE" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Scan Receipt</Text>
            </TouchableOpacity>

            {/* 3. Set Reminder (Orange) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setBudgetModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(251, 146, 60, 0.15)' }]}>
                <Ionicons name="calendar-outline" size={18} color="#FB923C" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Set Reminder</Text>
            </TouchableOpacity>

            {/* 4. Reports (Purple) */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => setReportModalVisible(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.quickActionIconCircle, { backgroundColor: 'rgba(192, 132, 252, 0.15)' }]}>
                <Ionicons name="bar-chart-outline" size={18} color="#C084FC" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={1}>Reports</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* =====================================================================
          INTERACTIVE MODALS & BOTTOM SHEETS
      ====================================================================== */}

      {/* 1. Add Expense Modal */}
      <Modal
        visible={addExpenseModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setAddExpenseModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setAddExpenseModalVisible(false)}
        >
          <View style={styles.modalCard} onStartShouldSetResponder={() => true}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalHeading}>Add Vehicle Expense</Text>
            <Text style={styles.modalSubText}>Log an expense for Toyota Camry (2024)</Text>

            {/* Category Selector */}
            <Text style={styles.inputLabel}>Category</Text>
            <View style={styles.categoryPickerRow}>
              {(['Fuel', 'Service', 'Repairs', 'Other'] as const).map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.categoryPickerBtn,
                    newCategory === cat && styles.categoryPickerBtnActive,
                  ]}
                  onPress={() => setNewCategory(cat)}
                >
                  <Text
                    style={[
                      styles.categoryPickerBtnText,
                      newCategory === cat && styles.categoryPickerBtnTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Title */}
            <Text style={styles.inputLabel}>Expense Title</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="e.g. Shell Petrol Refill or Wheel Alignment"
              placeholderTextColor="#64748B"
              value={newTitle}
              onChangeText={setNewTitle}
            />

            {/* Amount & Vendor Row */}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <View style={{ flex: 1 }}>
                <Text style={styles.inputLabel}>Amount (₹)</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="₹3,500"
                  placeholderTextColor="#64748B"
                  keyboardType="numeric"
                  value={newAmount}
                  onChangeText={setNewAmount}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.inputLabel}>Vendor / Station</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="e.g. Shell / Toyota Service"
                  placeholderTextColor="#64748B"
                  value={newVendor}
                  onChangeText={setNewVendor}
                />
              </View>
            </View>

            {/* Odometer & Notes */}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <View style={{ flex: 1 }}>
                <Text style={styles.inputLabel}>Odometer</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="24,580 km"
                  placeholderTextColor="#64748B"
                  value={newOdometer}
                  onChangeText={setNewOdometer}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.inputLabel}>Notes</Text>
                <TextInput
                  style={styles.modalInput}
                  placeholder="e.g. 40 L filled"
                  placeholderTextColor="#64748B"
                  value={newNotes}
                  onChangeText={setNewNotes}
                />
              </View>
            </View>

            <TouchableOpacity
              style={styles.saveModalBtn}
              onPress={handleAddExpense}
              activeOpacity={0.7}
            >
              <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
              <Text style={styles.saveModalBtnText}>Save Expense</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 2. Expense Detail Modal */}
      <Modal
        visible={!!selectedExpense}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedExpense(null)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setSelectedExpense(null)}
        >
          <View style={styles.modalCard} onStartShouldSetResponder={() => true}>
            {selectedExpense && (
              <>
                <View style={styles.modalHandle} />
                <View style={styles.modalHeaderRow}>
                  <View
                    style={[
                      styles.historyIconBadge,
                      { backgroundColor: selectedExpense.badgeBg, borderColor: selectedExpense.badgeBorder },
                    ]}
                  >
                    <Ionicons name={selectedExpense.icon} size={20} color={selectedExpense.iconColor} />
                  </View>
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.modalTitle}>{selectedExpense.title}</Text>
                    <Text style={styles.modalSub}>{selectedExpense.vendor}</Text>
                  </View>
                  <Text style={styles.modalCost}>{selectedExpense.amountFormatted}</Text>
                </View>

                <View style={styles.modalDetailsBox}>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Category</Text>
                    <Text style={[styles.modalDetailVal, { color: selectedExpense.pillTextColor }]}>
                      {selectedExpense.category}
                    </Text>
                  </View>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Date</Text>
                    <Text style={styles.modalDetailVal}>{selectedExpense.date}</Text>
                  </View>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Odometer</Text>
                    <Text style={styles.modalDetailVal}>{selectedExpense.odometer || '24,580 km'}</Text>
                  </View>
                  <View style={styles.modalDetailItem}>
                    <Text style={styles.modalDetailLabel}>Notes</Text>
                    <Text style={styles.modalDetailVal}>{selectedExpense.notes || 'None'}</Text>
                  </View>
                </View>

                <View style={styles.modalActionButtonsRow}>
                  <TouchableOpacity
                    style={styles.modalPrimaryBtn}
                    onPress={() => {
                      setSelectedExpense(null);
                      showToast('Expense details updated', 'success');
                    }}
                  >
                    <Ionicons name="create-outline" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                    <Text style={styles.modalPrimaryBtnText}>Edit Expense</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.modalSecondaryBtn}
                    onPress={() => handleDeleteExpense(selectedExpense.id)}
                  >
                    <Ionicons name="trash-outline" size={18} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 3. Filter Bottom Sheet Modal */}
      <Modal
        visible={filterModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setFilterModalVisible(false)}
        >
          <View style={styles.modalCard} onStartShouldSetResponder={() => true}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalHeading}>Filter Expenses</Text>
            <Text style={styles.modalSubText}>Filter records by vehicle, category, and date range</Text>

            <Text style={styles.inputLabel}>Category</Text>
            <View style={styles.categoryPickerRow}>
              {['All', 'Fuel', 'Service', 'Repairs', 'Other'].map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[
                    styles.categoryPickerBtn,
                    filterCategory === cat && styles.categoryPickerBtnActive,
                  ]}
                  onPress={() => setFilterCategory(cat)}
                >
                  <Text
                    style={[
                      styles.categoryPickerBtnText,
                      filterCategory === cat && styles.categoryPickerBtnTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.inputLabel}>Timeframe</Text>
            <View style={styles.categoryPickerRow}>
              {['Week', 'Month', '6 Months', 'Year'].map((tf) => (
                <TouchableOpacity
                  key={tf}
                  style={[
                    styles.categoryPickerBtn,
                    filterTimeframe === tf && styles.categoryPickerBtnActive,
                  ]}
                  onPress={() => setFilterTimeframe(tf)}
                >
                  <Text
                    style={[
                      styles.categoryPickerBtnText,
                      filterTimeframe === tf && styles.categoryPickerBtnTextActive,
                    ]}
                  >
                    {tf}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={styles.saveModalBtn}
              onPress={() => {
                setActiveFilter(filterCategory);
                setSelectedPeriod(filterTimeframe);
                setFilterModalVisible(false);
                showToast('Filters applied', 'success');
              }}
            >
              <Text style={styles.saveModalBtnText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 4. Full Report Modal */}
      <Modal
        visible={reportModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setReportModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setReportModalVisible(false)}
        >
          <View style={styles.modalCard} onStartShouldSetResponder={() => true}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalHeading}>Vehicle Expense Report</Text>
            <Text style={styles.modalSubText}>Annual cost of ownership breakdown for Toyota Camry 2024</Text>

            <View style={styles.modalDetailsBox}>
              <View style={styles.modalDetailItem}>
                <Text style={styles.modalDetailLabel}>Total Spent (YTD)</Text>
                <Text style={[styles.modalDetailVal, { color: '#38BDF8' }]}>₹1,42,850</Text>
              </View>
              <View style={styles.modalDetailItem}>
                <Text style={styles.modalDetailLabel}>Monthly Average</Text>
                <Text style={styles.modalDetailVal}>₹11,904 / mo</Text>
              </View>
              <View style={styles.modalDetailItem}>
                <Text style={styles.modalDetailLabel}>Cost Per Kilometer</Text>
                <Text style={[styles.modalDetailVal, { color: '#34D399' }]}>₹5.81 / km</Text>
              </View>
              <View style={styles.modalDetailItem}>
                <Text style={styles.modalDetailLabel}>Fuel Efficiency</Text>
                <Text style={styles.modalDetailVal}>14.8 km/L</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.saveModalBtn}
              onPress={() => {
                setReportModalVisible(false);
                showToast('Expense statement PDF exported to Documents', 'success');
              }}
            >
              <Ionicons name="download-outline" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
              <Text style={styles.saveModalBtnText}>Export Report (PDF)</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 5. Set Reminder / Budget Modal */}
      <Modal
        visible={budgetModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setBudgetModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setBudgetModalVisible(false)}
        >
          <View style={styles.modalCard} onStartShouldSetResponder={() => true}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalHeading}>Vehicle Budget & Reminders</Text>
            <Text style={styles.modalSubText}>Set monthly spend caps and proactive maintenance alerts</Text>

            <Text style={styles.inputLabel}>Monthly Budget Limit (₹)</Text>
            <TextInput
              style={styles.modalInput}
              defaultValue="₹25,000"
              placeholderTextColor="#64748B"
              keyboardType="numeric"
            />

            <Text style={styles.inputLabel}>Alert Threshold</Text>
            <TextInput
              style={styles.modalInput}
              defaultValue="85% of monthly budget"
              placeholderTextColor="#64748B"
            />

            <TouchableOpacity
              style={styles.saveModalBtn}
              onPress={() => {
                setBudgetModalVisible(false);
                showToast('Vehicle budget configured & reminders active', 'success');
              }}
            >
              <Text style={styles.saveModalBtnText}>Save Budget Settings</Text>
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
    height: 440,
    zIndex: 0,
  },
  scrollView: {
    flex: 1,
    zIndex: 1,
  },
  scrollContent: {
    paddingHorizontal: 14,
  },

  /* 1. Header */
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
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerAddBtn: {
    borderColor: 'rgba(56, 189, 248, 0.35)',
    backgroundColor: 'rgba(14, 165, 233, 0.12)',
  },
  headerCenterRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  cyanWalletBadge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(8, 30, 50, 0.90)',
    borderWidth: 1.5,
    borderColor: '#22D3EE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    shadowColor: '#22D3EE',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.55,
    shadowRadius: 8,
    elevation: 4,
  },
  headerTextWrapper: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: -0.3,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 1,
  },

  /* 2. Vehicle Context Card */
  vehicleContextCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.20)',
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
  },
  camryImageWrapper: {
    width: 90,
    height: 56,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
    marginRight: 10,
  },
  camryImage: {
    width: '100%',
    height: '100%',
  },
  camryImageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(2, 6, 23, 0.25)',
  },
  vehicleContextCenter: {
    flex: 1,
  },
  vehicleContextTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  vehicleContextSpecs: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
    marginBottom: 4,
  },
  primaryPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#38BDF8',
    backgroundColor: 'rgba(14, 165, 233, 0.12)',
  },
  primaryPillText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#38BDF8',
  },
  vehicleContextRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  contextWalletBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(34, 211, 238, 0.15)',
    borderWidth: 1,
    borderColor: '#22D3EE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 3,
  },
  contextAmountText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  contextThisMonthLabel: {
    fontSize: 10,
    color: '#94A3B8',
  },

  /* 3. Expense Overview */
  overviewCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
  },
  overviewSectionTitle: {
    fontSize: 13,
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
    fontSize: 13,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  overviewMetricLabel: {
    fontSize: 10,
    color: '#94A3B8',
    textAlign: 'center',
  },
  overviewDivider: {
    width: 1,
    height: 36,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },

  /* 4. Total Vehicle Cost Hero Card */
  totalCostHeroCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.25)',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  totalCostTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  totalCostHeading: {
    fontSize: 13,
    fontWeight: '600',
    color: '#94A3B8',
    marginBottom: 4,
  },
  totalCostAmount: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F8FAFC',
    letterSpacing: -0.5,
  },
  totalCostSubtitle: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 2,
  },
  heroRightVisualBox: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: 90,
    height: 50,
  },
  heroWalletCircleGlow: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(14, 165, 233, 0.20)',
    borderWidth: 1.5,
    borderColor: '#38BDF8',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  carWireframeWatermark: {
    position: 'absolute',
    right: 0,
    bottom: -2,
    zIndex: 1,
    opacity: 0.85,
  },
  totalCostStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  monthlyAverageText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  statMuted: {
    fontSize: 11,
    fontWeight: '400',
    color: '#94A3B8',
  },
  growthBadgeRow: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: 'rgba(52, 211, 153, 0.15)',
  },
  growthBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#34D399',
  },
  totalCostProgressBarTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    marginBottom: 8,
  },
  totalCostProgressBarFill: {
    width: '78%',
    height: '100%',
    borderRadius: 2,
    backgroundColor: '#22D3EE',
  },
  totalCostBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  progressThisYearLabel: {
    fontSize: 11,
    color: '#94A3B8',
  },
  viewFullReportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewFullReportText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#38BDF8',
  },

  /* 5. Period Selector */
  periodSelectorContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 14,
    padding: 3,
    marginBottom: 12,
  },
  periodTab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 10,
  },
  periodTabActive: {
    backgroundColor: 'rgba(14, 165, 233, 0.18)',
    borderWidth: 1,
    borderColor: '#38BDF8',
  },
  periodTabText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#94A3B8',
  },
  periodTabTextActive: {
    color: '#38BDF8',
    fontWeight: '600',
  },

  /* 6. Analytics Section (Two Columns) */
  analyticsTwoColRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  analyticsColCard: {
    flex: 1,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 12,
  },
  analyticsColTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  analyticsColAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  analyticsColSub: {
    fontSize: 10,
    color: '#94A3B8',
    marginBottom: 6,
  },
  chartContainer: {
    marginTop: 2,
  },
  svgAxisLabelY20: { position: 'absolute', left: 0, top: 4, fontSize: 8, color: '#64748B' },
  svgAxisLabelY15: { position: 'absolute', left: 0, top: 20, fontSize: 8, color: '#64748B' },
  svgAxisLabelY10: { position: 'absolute', left: 0, top: 36, fontSize: 8, color: '#64748B' },
  svgAxisLabelY5: { position: 'absolute', left: 0, top: 52, fontSize: 8, color: '#64748B' },
  svgAxisLabelY0: { position: 'absolute', left: 4, top: 62, fontSize: 8, color: '#64748B' },
  chartXLabelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
    paddingHorizontal: 2,
  },
  chartXLabel: {
    fontSize: 8,
    color: '#64748B',
  },

  /* Donut with Legend */
  donutWithLegendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  donutSvgWrapper: {
    width: 68,
    height: 68,
    justifyContent: 'center',
    alignItems: 'center',
  },
  breakdownLegendCol: {
    flex: 1,
    marginLeft: 6,
    gap: 4,
  },
  breakdownLegendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  legendCatName: {
    fontSize: 10,
    color: '#94A3B8',
    flex: 1,
  },
  legendCatAmount: {
    fontSize: 10,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  legendCatPercent: {
    fontSize: 8,
    color: '#64748B',
  },

  /* 7. Search & Filters */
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

  /* 8. Filter Chips */
  filterChipsScroll: {
    marginBottom: 12,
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

  /* 9. Expense History */
  historySectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  historySectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  historyCountText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#22D3EE',
  },
  historyContinuousCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    paddingVertical: 4,
    marginBottom: 12,
  },
  historyRowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  historyIconBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  historyCenterCol: {
    flex: 1,
  },
  historyRowTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  historyRowSub: {
    fontSize: 10,
    color: '#94A3B8',
    marginTop: 2,
  },
  historyRightCol: {
    alignItems: 'flex-end',
    marginRight: 4,
  },
  historyRowAmount: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  historyCategoryPill: {
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 4,
  },
  historyCategoryPillText: {
    fontSize: 9,
    fontWeight: '600',
  },
  historyDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginHorizontal: 12,
  },

  /* 10. Cost Categories */
  costCategoriesCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  costCategoriesTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 8,
  },
  costCategoryMiniRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  costCategoryItem: {
    alignItems: 'flex-start',
  },
  costCategoryLabel: {
    fontSize: 10,
    color: '#94A3B8',
  },
  costCategoryPercent: {
    fontSize: 9,
    color: '#64748B',
    marginTop: 1,
  },
  costCategoryMultiBar: {
    flexDirection: 'row',
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    gap: 2,
  },
  multiBarSegment: {
    height: '100%',
    borderRadius: 1,
  },

  /* 11. Upcoming Expenses */
  upcomingCard: {
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  upcomingHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  upcomingSectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  upcomingItemsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  upcomingItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  upcomingIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  upcomingTitle: {
    fontSize: 10,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  upcomingSub: {
    fontSize: 9,
    color: '#94A3B8',
    marginTop: 1,
  },
  upcomingItemDivider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginHorizontal: 6,
  },

  /* 12. Quick Actions */
  quickActionsSection: {
    marginBottom: 10,
  },
  quickActionsHeading: {
    fontSize: 14,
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

  /* Modals */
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
  modalHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F8FAFC',
    marginBottom: 4,
  },
  modalSubText: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 8,
    marginBottom: 4,
  },
  categoryPickerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 4,
  },
  categoryPickerBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: 'rgba(15, 23, 42, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  categoryPickerBtnActive: {
    backgroundColor: 'rgba(14, 165, 233, 0.18)',
    borderColor: '#38BDF8',
  },
  categoryPickerBtnText: {
    fontSize: 11,
    color: '#94A3B8',
  },
  categoryPickerBtnTextActive: {
    color: '#38BDF8',
    fontWeight: '600',
  },
  modalInput: {
    height: 42,
    borderRadius: 10,
    backgroundColor: 'rgba(2, 6, 23, 0.60)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingHorizontal: 12,
    fontSize: 13,
    color: '#F8FAFC',
  },
  saveModalBtn: {
    height: 46,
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
    color: '#38BDF8',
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
    height: 46,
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
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
