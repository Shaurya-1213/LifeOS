import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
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

import { useFinanceAnalytics, usePayments } from '../hooks/useFinance';

export function FinanceDashboardScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  const { data: analyticsData } = useFinanceAnalytics();
  const { data: paymentsData } = usePayments();

  const [currentMonthIndex, setCurrentMonthIndex] = useState(7); // August 2026

  const months = [
    'January 2026', 'February 2026', 'March 2026', 'April 2026',
    'May 2026', 'June 2026', 'July 2026', 'August 2026',
    'September 2026', 'October 2026', 'November 2026', 'December 2026',
  ];

  const handlePrevMonth = () => {
    setCurrentMonthIndex((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const handleNextMonth = () => {
    setCurrentMonthIndex((prev) => (prev < months.length - 1 ? prev + 1 : prev));
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={360}>
          <Defs>
            <SvgLinearGradient id="finAmbientGrad" x1="0.6" y1="0" x2="0.9" y2="0.9">
              <Stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.4" />
              <Stop offset="60%" stopColor="#0B132B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={360} fill="url(#finAmbientGrad)" />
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
        {/* Header: Wallet Icon + Finance Title + Add (+) Button */}
        <View style={styles.header}>
          <View style={styles.headerLeftRow}>
            {navigation.canGoBack() && (
              <TouchableOpacity
                style={styles.headerBackBtn}
                onPress={() => navigation.goBack()}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel="Go back"
              >
                <Ionicons name="chevron-back" size={22} color="#F5F7FF" />
              </TouchableOpacity>
            )}
            <View style={styles.walletIconBox}>
              <Ionicons name="wallet-outline" size={24} color="#38BDF8" />
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>Finance</Text>
              <Text style={styles.headerSubtitle}>Your money at a glance</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('AddEditPayment')}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add transaction"
          >
            <Ionicons name="add" size={24} color="#60A5FA" />
          </TouchableOpacity>
        </View>

        {/* Month Selector Pill */}
        <View style={styles.monthSelectorPill}>
          <TouchableOpacity onPress={handlePrevMonth} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="chevron-back" size={16} color="#A7ADBD" />
          </TouchableOpacity>

          <View style={styles.monthTextWrapper}>
            <Text style={styles.monthTitle}>{months[currentMonthIndex]}</Text>
            <Text style={styles.monthSubtitle}>This month</Text>
          </View>

          <TouchableOpacity onPress={handleNextMonth} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name="chevron-forward" size={16} color="#A7ADBD" />
          </TouchableOpacity>
        </View>

        {/* Section 1: Financial Health + Net Worth (Side-by-Side) */}
        <View style={styles.topCardsRow}>
          {/* Card A: Financial Health */}
          <TouchableOpacity
            style={styles.healthCard}
            onPress={() => navigation.navigate('FinanceAnalytics')}
            activeOpacity={0.8}
          >
            <Text style={styles.cardHeaderTitle}>Financial Health</Text>

            <View style={styles.healthContentRow}>
              {/* Score Circular Ring */}
              <View style={styles.healthRingWrapper}>
                <Svg width={68} height={68} viewBox="0 0 68 68">
                  <Defs>
                    <SvgLinearGradient id="healthGrad" x1="0" y1="0" x2="1" y2="1">
                      <Stop offset="0%" stopColor="#3B82F6" />
                      <Stop offset="50%" stopColor="#22D3EE" />
                      <Stop offset="100%" stopColor="#34D399" />
                    </SvgLinearGradient>
                  </Defs>
                  <Circle cx="34" cy="34" r="28" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="6" fill="none" />
                  <Circle
                    cx="34"
                    cy="34"
                    r="28"
                    stroke="url(#healthGrad)"
                    strokeWidth="6"
                    fill="none"
                    strokeDasharray="175"
                    strokeDashoffset="32"
                    strokeLinecap="round"
                    transform="rotate(-90 34 34)"
                  />
                </Svg>
                <View style={styles.healthScoreCenter}>
                  <Text style={styles.healthScoreText}>82</Text>
                  <Text style={styles.healthMaxText}>/100</Text>
                </View>
              </View>

              {/* Text & Status Pill */}
              <View style={styles.healthTextWrapper}>
                <Text style={styles.healthDesc}>
                  You're managing your finances well this month.
                </Text>
                <View style={styles.healthPill}>
                  <View style={styles.greenDot} />
                  <Text style={styles.healthPillText}>Healthy</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>

          {/* Card B: Net Worth */}
          <TouchableOpacity
            style={styles.netWorthCard}
            onPress={() => navigation.navigate('FinanceAnalytics')}
            activeOpacity={0.8}
          >
            <View style={styles.cardHeaderRow}>
              <Text style={styles.cardHeaderTitle}>Net Worth</Text>
              <Ionicons name="trending-up-outline" size={16} color="#A7ADBD" />
            </View>

            <View style={{ marginTop: 4 }}>
              <Text style={styles.netWorthValue}>₹4,82,500</Text>
              <Text style={styles.netWorthChange}>↑ ₹18,400 this month</Text>
            </View>

            {/* Glowing Line Chart */}
            <View style={styles.netWorthGraphWrapper}>
              <Svg width="100%" height={38} viewBox="0 0 140 38">
                <Defs>
                  <SvgLinearGradient id="chartGrad" x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0%" stopColor="#38BDF8" />
                    <Stop offset="100%" stopColor="#22D3EE" />
                  </SvgLinearGradient>
                </Defs>
                <Path
                  d="M0 32 Q 25 30, 40 24 T 80 20 T 110 14 T 140 6"
                  stroke="url(#chartGrad)"
                  strokeWidth="2.2"
                  fill="none"
                  strokeLinecap="round"
                />
                <Circle cx="40" cy="24" r="2.5" fill="#38BDF8" />
                <Circle cx="80" cy="20" r="2.5" fill="#22D3EE" />
                <Circle cx="110" cy="14" r="2.5" fill="#22D3EE" />
                <Circle cx="138" cy="6" r="3" fill="#FFFFFF" stroke="#22D3EE" strokeWidth="2" />
              </Svg>
            </View>
          </TouchableOpacity>
        </View>

        {/* Section 2: Cash Flow (Income & Expenses) */}
        <Text style={styles.sectionTitle}>Cash Flow</Text>
        <View style={styles.cashFlowRow}>
          {/* Income */}
          <View style={styles.cashFlowCard}>
            <View style={[styles.cashFlowIconBox, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
              <Ionicons name="arrow-down" size={20} color="#34D399" />
            </View>
            <View style={styles.cashFlowTextWrapper}>
              <Text style={styles.cashFlowLabel}>Income</Text>
              <Text style={styles.cashFlowValue}>₹78,500</Text>
              <Text style={styles.cashFlowPositive}>↑ 8.4% vs last month</Text>
            </View>
          </View>

          {/* Expenses */}
          <View style={styles.cashFlowCard}>
            <View style={[styles.cashFlowIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="arrow-up" size={20} color="#A855F7" />
            </View>
            <View style={styles.cashFlowTextWrapper}>
              <Text style={styles.cashFlowLabel}>Expenses</Text>
              <Text style={styles.cashFlowValue}>₹46,280</Text>
              <Text style={styles.cashFlowPositive}>↓ 3.2% vs last month</Text>
            </View>
          </View>
        </View>

        {/* Section 3: Available Balance */}
        <View style={styles.availableBalanceCard}>
          <View>
            <Text style={styles.cashFlowLabel}>Available Balance</Text>
            <Text style={styles.availableBalanceValue}>₹32,220</Text>
            <Text style={styles.availableBalanceSubtitle}>After this month's expenses</Text>
          </View>

          <View style={styles.segmentedBarWrapper}>
            <View style={styles.segmentedLegendRow}>
              <Text style={[styles.segLegendText, { color: '#34D399' }]}>Income</Text>
              <Text style={[styles.segLegendText, { color: '#A855F7' }]}>Expenses</Text>
              <Text style={[styles.segLegendText, { color: '#38BDF8' }]}>Remaining</Text>
            </View>
            <View style={styles.segmentedBar}>
              <View style={[styles.segBlock, { flex: 5, backgroundColor: '#34D399' }]} />
              <View style={[styles.segBlock, { flex: 3, backgroundColor: '#A855F7' }]} />
              <View style={[styles.segBlock, { flex: 2, backgroundColor: '#2563EB' }]} />
            </View>
          </View>
        </View>

        {/* Section 4: Spending Breakdown */}
        <View style={styles.breakdownCard}>
          <Text style={styles.cardHeaderTitle}>Spending Breakdown</Text>

          {/* Donut Chart & Legend */}
          <View style={styles.donutLegendRow}>
            {/* Donut Chart */}
            <View style={styles.donutWrapper}>
              <Svg width={120} height={120} viewBox="0 0 120 120">
                <G transform="rotate(-90 60 60)">
                  {/* Food 28% (Blue) */}
                  <Circle
                    cx="60"
                    cy="60"
                    r="46"
                    stroke="#3B82F6"
                    strokeWidth="14"
                    fill="none"
                    strokeDasharray="289"
                    strokeDashoffset="208"
                  />
                  {/* Bills 22% (Purple) */}
                  <Circle
                    cx="60"
                    cy="60"
                    r="46"
                    stroke="#8B5CF6"
                    strokeWidth="14"
                    fill="none"
                    strokeDasharray="289"
                    strokeDashoffset="225"
                    transform="rotate(100 60 60)"
                  />
                  {/* Transport 18% (Cyan) */}
                  <Circle
                    cx="60"
                    cy="60"
                    r="46"
                    stroke="#06B6D4"
                    strokeWidth="14"
                    fill="none"
                    strokeDasharray="289"
                    strokeDashoffset="237"
                    transform="rotate(180 60 60)"
                  />
                  {/* Shopping 16% (Orange) */}
                  <Circle
                    cx="60"
                    cy="60"
                    r="46"
                    stroke="#F97316"
                    strokeWidth="14"
                    fill="none"
                    strokeDasharray="289"
                    strokeDashoffset="242"
                    transform="rotate(245 60 60)"
                  />
                  {/* Other 16% (Green) */}
                  <Circle
                    cx="60"
                    cy="60"
                    r="46"
                    stroke="#84CC16"
                    strokeWidth="14"
                    fill="none"
                    strokeDasharray="289"
                    strokeDashoffset="242"
                    transform="rotate(303 60 60)"
                  />
                </G>
              </Svg>
              <View style={styles.donutCenterText}>
                <Text style={styles.donutTotal}>₹46,280</Text>
                <Text style={styles.donutLabel}>Total spent</Text>
              </View>
            </View>

            {/* Legend List */}
            <View style={styles.legendList}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#3B82F6' }]} />
                <Text style={styles.legendCategory}>Food</Text>
                <Text style={styles.legendPercent}>28%</Text>
                <Text style={styles.legendAmount}>₹12,960</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#06B6D4' }]} />
                <Text style={styles.legendCategory}>Transport</Text>
                <Text style={styles.legendPercent}>18%</Text>
                <Text style={styles.legendAmount}>₹8,340</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#F97316' }]} />
                <Text style={styles.legendCategory}>Shopping</Text>
                <Text style={styles.legendPercent}>16%</Text>
                <Text style={styles.legendAmount}>₹7,280</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#8B5CF6' }]} />
                <Text style={styles.legendCategory}>Bills</Text>
                <Text style={styles.legendPercent}>22%</Text>
                <Text style={styles.legendAmount}>₹10,180</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#84CC16' }]} />
                <Text style={styles.legendCategory}>Other</Text>
                <Text style={styles.legendPercent}>16%</Text>
                <Text style={styles.legendAmount}>₹7,520</Text>
              </View>
            </View>
          </View>

          {/* Progress Rows */}
          <View style={styles.progressRowsContainer}>
            {/* Food */}
            <View style={styles.categoryProgressRow}>
              <View style={[styles.catIconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
                <Ionicons name="restaurant-outline" size={16} color="#3B82F6" />
              </View>
              <Text style={styles.catName}>Food</Text>
              <View style={styles.catProgressBarWrapper}>
                <View style={[styles.catProgressBar, { width: '56%', backgroundColor: '#3B82F6' }]} />
              </View>
              <Text style={styles.catAmount}>₹12,960</Text>
              <Text style={styles.catPercent}>28%</Text>
            </View>

            <View style={styles.catDivider} />

            {/* Bills */}
            <View style={styles.categoryProgressRow}>
              <View style={[styles.catIconBox, { backgroundColor: 'rgba(139, 92, 246, 0.15)' }]}>
                <Ionicons name="document-text-outline" size={16} color="#8B5CF6" />
              </View>
              <Text style={styles.catName}>Bills</Text>
              <View style={styles.catProgressBarWrapper}>
                <View style={[styles.catProgressBar, { width: '44%', backgroundColor: '#8B5CF6' }]} />
              </View>
              <Text style={styles.catAmount}>₹10,180</Text>
              <Text style={styles.catPercent}>22%</Text>
            </View>

            <View style={styles.catDivider} />

            {/* Transport */}
            <View style={styles.categoryProgressRow}>
              <View style={[styles.catIconBox, { backgroundColor: 'rgba(6, 182, 212, 0.15)' }]}>
                <Ionicons name="car-outline" size={16} color="#06B6D4" />
              </View>
              <Text style={styles.catName}>Transport</Text>
              <View style={styles.catProgressBarWrapper}>
                <View style={[styles.catProgressBar, { width: '36%', backgroundColor: '#06B6D4' }]} />
              </View>
              <Text style={styles.catAmount}>₹8,340</Text>
              <Text style={styles.catPercent}>18%</Text>
            </View>
          </View>
        </View>

        {/* Section 5: Needs Attention */}
        <Text style={styles.sectionTitle}>Needs Attention</Text>
        <View style={styles.topCardsRow}>
          {/* Upcoming Payment */}
          <TouchableOpacity
            style={styles.attentionCard}
            onPress={() => navigation.navigate('PaymentList')}
            activeOpacity={0.8}
          >
            <View style={styles.attentionHeaderRow}>
              <Ionicons name="calendar-outline" size={18} color="#F97316" />
              <Text style={styles.attentionHeaderTitle}>Upcoming Payment</Text>
            </View>
            <Text style={styles.attentionMainText}>Rent</Text>
            <Text style={styles.attentionSubText}>Due in 3 days</Text>
            <View style={styles.attentionBottomRow}>
              <Text style={styles.attentionAmount}>₹18,000</Text>
              <Ionicons name="chevron-forward" size={14} color="#A7ADBD" />
            </View>
          </TouchableOpacity>

          {/* Budget Alert */}
          <TouchableOpacity
            style={styles.attentionCard}
            onPress={() => navigation.navigate('FinanceAnalytics')}
            activeOpacity={0.8}
          >
            <View style={styles.attentionHeaderRow}>
              <Ionicons name="warning-outline" size={18} color="#F97316" />
              <Text style={styles.attentionHeaderTitle}>Budget Alert</Text>
            </View>
            <Text style={styles.attentionAlertBody}>
              Food spending is 82% of monthly budget
            </Text>
            <View style={[styles.attentionBottomRow, { justifyContent: 'flex-end', marginTop: 14 }]}>
              <Ionicons name="chevron-forward" size={14} color="#A7ADBD" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Section 6: Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickActionsContainer}
        >
          {/* Action 1: Expense */}
          <TouchableOpacity
            style={styles.actionPill}
            onPress={() => navigation.navigate('AddEditPayment')}
            activeOpacity={0.7}
          >
            <Ionicons name="add-circle-outline" size={20} color="#3B82F6" style={{ marginRight: 6 }} />
            <Text style={styles.actionText}>Expense</Text>
          </TouchableOpacity>

          {/* Action 2: Income */}
          <TouchableOpacity
            style={styles.actionPill}
            onPress={() => navigation.navigate('AddEditPayment')}
            activeOpacity={0.7}
          >
            <Ionicons name="add-circle-outline" size={20} color="#34D399" style={{ marginRight: 6 }} />
            <Text style={styles.actionText}>Income</Text>
          </TouchableOpacity>

          {/* Action 3: Money Lent */}
          <TouchableOpacity
            style={styles.actionPill}
            onPress={() => navigation.navigate('MoneyLentList')}
            activeOpacity={0.7}
          >
            <Ionicons name="hand-left-outline" size={18} color="#22D3EE" style={{ marginRight: 6 }} />
            <Text style={styles.actionText}>Money Lent</Text>
          </TouchableOpacity>

          {/* Action 4: Money Borrowed */}
          <TouchableOpacity
            style={styles.actionPill}
            onPress={() => navigation.navigate('MoneyBorrowedList')}
            activeOpacity={0.7}
          >
            <Ionicons name="cash-outline" size={18} color="#A855F7" style={{ marginRight: 6 }} />
            <Text style={styles.actionText}>Money Borrowed</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Section 7: Recent Transactions */}
        <View style={styles.recentHeaderRow}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('PaymentList')}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.viewAllText}>View All &gt;</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.transactionsCard}>
          {/* Row 1: Dinner */}
          <TouchableOpacity
            style={styles.transactionRow}
            onPress={() => navigation.navigate('PaymentList')}
            activeOpacity={0.7}
          >
            <View style={[styles.txIconBox, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="restaurant-outline" size={18} color="#3B82F6" />
            </View>
            <View style={styles.txInfoWrapper}>
              <Text style={styles.txTitle}>Dinner</Text>
              <Text style={styles.txSubtitle}>Today • Food</Text>
            </View>
            <Text style={styles.txExpenseAmount}>- ₹850</Text>
            <Ionicons name="chevron-forward" size={16} color="#64748B" style={{ marginLeft: 6 }} />
          </TouchableOpacity>

          <View style={styles.txDivider} />

          {/* Row 2: Salary */}
          <TouchableOpacity
            style={styles.transactionRow}
            onPress={() => navigation.navigate('PaymentList')}
            activeOpacity={0.7}
          >
            <View style={[styles.txIconBox, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
              <Ionicons name="wallet-outline" size={18} color="#34D399" />
            </View>
            <View style={styles.txInfoWrapper}>
              <Text style={styles.txTitle}>Salary</Text>
              <Text style={styles.txSubtitle}>Aug 22 • Income</Text>
            </View>
            <Text style={styles.txIncomeAmount}>+ ₹75,000</Text>
            <Ionicons name="chevron-forward" size={16} color="#64748B" style={{ marginLeft: 6 }} />
          </TouchableOpacity>

          <View style={styles.txDivider} />

          {/* Row 3: Fuel */}
          <TouchableOpacity
            style={styles.transactionRow}
            onPress={() => navigation.navigate('PaymentList')}
            activeOpacity={0.7}
          >
            <View style={[styles.txIconBox, { backgroundColor: 'rgba(6, 182, 212, 0.15)' }]}>
              <Ionicons name="car-outline" size={18} color="#06B6D4" />
            </View>
            <View style={styles.txInfoWrapper}>
              <Text style={styles.txTitle}>Fuel</Text>
              <Text style={styles.txSubtitle}>Aug 21 • Vehicle</Text>
            </View>
            <Text style={styles.txExpenseAmount}>- ₹2,400</Text>
            <Ionicons name="chevron-forward" size={16} color="#64748B" style={{ marginLeft: 6 }} />
          </TouchableOpacity>

          <View style={styles.txDivider} />

          {/* Row 4: Electricity Bill */}
          <TouchableOpacity
            style={styles.transactionRow}
            onPress={() => navigation.navigate('PaymentList')}
            activeOpacity={0.7}
          >
            <View style={[styles.txIconBox, { backgroundColor: 'rgba(139, 92, 246, 0.15)' }]}>
              <Ionicons name="document-text-outline" size={18} color="#8B5CF6" />
            </View>
            <View style={styles.txInfoWrapper}>
              <Text style={styles.txTitle}>Electricity Bill</Text>
              <Text style={styles.txSubtitle}>Aug 20 • Bills</Text>
            </View>
            <Text style={styles.txExpenseAmount}>- ₹1,850</Text>
            <Ionicons name="chevron-forward" size={16} color="#64748B" style={{ marginLeft: 6 }} />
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
    height: 360,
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
    justifyContent: 'space-between',
    marginBottom: 8,
    marginTop: 4,
  },
  headerLeftRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerBackBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(18, 24, 38, 0.75)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  walletIconBox: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: 'rgba(59, 130, 246, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerTextContainer: {
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: screenWidth < 375 ? 26 : 28,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.4,
  },
  headerSubtitle: {
    fontSize: 13.5,
    color: '#A7ADBD',
    marginTop: 2,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  monthSelectorPill: {
    width: 220,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginVertical: 10,
  },
  monthTextWrapper: {
    alignItems: 'center',
  },
  monthTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  monthSubtitle: {
    fontSize: 10.5,
    fontWeight: '500',
    color: '#3B82F6',
    marginTop: 1,
  },
  topCardsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  healthCard: {
    flex: 1,
    minHeight: 160,
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    padding: 12,
    justifyContent: 'space-between',
  },
  cardHeaderTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  healthContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  healthRingWrapper: {
    width: 68,
    height: 68,
    justifyContent: 'center',
    alignItems: 'center',
  },
  healthScoreCenter: {
    position: 'absolute',
    alignItems: 'center',
  },
  healthScoreText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  healthMaxText: {
    fontSize: 9.5,
    color: '#64748B',
    marginTop: -2,
  },
  healthTextWrapper: {
    flex: 1,
  },
  healthDesc: {
    fontSize: 10,
    color: '#A7ADBD',
    lineHeight: 13,
  },
  healthPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(52, 211, 153, 0.15)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    alignSelf: 'flex-start',
    marginTop: 6,
    gap: 4,
  },
  greenDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#34D399',
  },
  healthPillText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#34D399',
  },
  netWorthCard: {
    flex: 1,
    minHeight: 160,
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    padding: 12,
    justifyContent: 'space-between',
  },
  netWorthValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.3,
  },
  netWorthChange: {
    fontSize: 10,
    fontWeight: '500',
    color: '#34D399',
    marginTop: 2,
  },
  netWorthGraphWrapper: {
    height: 38,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F5F5F7',
    marginBottom: 8,
    letterSpacing: -0.2,
  },
  cashFlowRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  cashFlowCard: {
    flex: 1,
    height: 84,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cashFlowIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  cashFlowTextWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  cashFlowLabel: {
    fontSize: 11,
    color: '#A7ADBD',
  },
  cashFlowValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 1,
  },
  cashFlowPositive: {
    fontSize: 9.5,
    fontWeight: '500',
    color: '#34D399',
    marginTop: 1,
  },
  availableBalanceCard: {
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  availableBalanceValue: {
    fontSize: 19,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.3,
    marginTop: 2,
  },
  availableBalanceSubtitle: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 1,
  },
  segmentedBarWrapper: {
    width: 140,
    alignItems: 'flex-end',
  },
  segmentedLegendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 4,
  },
  segLegendText: {
    fontSize: 9.5,
    fontWeight: '500',
  },
  segmentedBar: {
    height: 7,
    width: '100%',
    borderRadius: 3.5,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  segBlock: {
    height: '100%',
  },
  breakdownCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 14,
    marginBottom: 12,
  },
  donutLegendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  donutWrapper: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  donutCenterText: {
    position: 'absolute',
    alignItems: 'center',
  },
  donutTotal: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  donutLabel: {
    fontSize: 9,
    color: '#64748B',
    marginTop: 1,
  },
  legendList: {
    flex: 1,
    marginLeft: 14,
    gap: 5,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  legendCategory: {
    fontSize: 11,
    color: '#A7ADBD',
    flex: 1,
  },
  legendPercent: {
    fontSize: 11,
    color: '#64748B',
    width: 32,
  },
  legendAmount: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  progressRowsContainer: {
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.06)',
    paddingTop: 10,
  },
  categoryProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  catIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  catName: {
    fontSize: 12,
    color: '#FFFFFF',
    width: 68,
  },
  catProgressBarWrapper: {
    flex: 1,
    height: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 2.5,
    marginHorizontal: 8,
    overflow: 'hidden',
  },
  catProgressBar: {
    height: '100%',
    borderRadius: 2.5,
  },
  catAmount: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#FFFFFF',
    width: 58,
    textAlign: 'right',
  },
  catPercent: {
    fontSize: 11,
    color: '#64748B',
    width: 32,
    textAlign: 'right',
  },
  catDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    marginVertical: 4,
  },
  attentionCard: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(249, 115, 22, 0.25)',
    padding: 12,
    justifyContent: 'space-between',
    minHeight: 100,
  },
  attentionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  attentionHeaderTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#F97316',
  },
  attentionMainText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginTop: 4,
  },
  attentionSubText: {
    fontSize: 10,
    color: '#A7ADBD',
    marginTop: 1,
  },
  attentionAlertBody: {
    fontSize: 11,
    color: '#A7ADBD',
    lineHeight: 14,
    marginTop: 4,
  },
  attentionBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  attentionAmount: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  actionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#F5F7FF',
  },
  recentHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  viewAllText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#3B82F6',
  },
  transactionsCard: {
    borderRadius: 18,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 12,
    marginBottom: 10,
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  txIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  txInfoWrapper: {
    flex: 1,
  },
  txTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  txSubtitle: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 1,
  },
  txExpenseAmount: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#F87171',
  },
  txIncomeAmount: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#34D399',
  },
  txDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginVertical: 4,
  },
});
