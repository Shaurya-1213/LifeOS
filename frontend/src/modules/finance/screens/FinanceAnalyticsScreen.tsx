import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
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
  Line,
  G,
} from 'react-native-svg';

import { useFinanceAnalytics } from '../hooks/useFinance';

export function FinanceAnalyticsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  // Optional backend hook integration (gracefully falls back to mockup defaults)
  const { data: _analyticsData } = useFinanceAnalytics();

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

  // Donut chart geometry
  const donutRadius = 46;
  const donutCircumference = 2 * Math.PI * donutRadius; // ≈ 289.02

  const categorySegments = [
    { name: 'Food', percent: 28, amount: 12960, color: '#38BDF8', icon: 'restaurant-outline' },
    { name: 'Bills', percent: 22, amount: 10180, color: '#A855F7', icon: 'document-text-outline' },
    { name: 'Transport', percent: 18, amount: 8340, color: '#22D3EE', icon: 'car-outline' },
    { name: 'Shopping', percent: 16, amount: 7280, color: '#F59E0B', icon: 'bag-handle-outline' },
    { name: 'Other', percent: 16, amount: 7520, color: '#34D399', icon: 'grid-outline' },
  ];

  // Calculate segment offsets
  let cumulativePercent = 0;
  const donutSlices = categorySegments.map((cat) => {
    const strokeDasharray = `${(cat.percent / 100) * donutCircumference - 3} ${donutCircumference}`;
    const strokeDashoffset = -((cumulativePercent / 100) * donutCircumference);
    cumulativePercent += cat.percent;
    return {
      ...cat,
      strokeDasharray,
      strokeDashoffset,
    };
  });

  // Circular ring geometry for Budget 82%
  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius; // ≈ 138.23
  const ringDasharray = `${0.82 * ringCircumference} ${ringCircumference}`;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={380}>
          <Defs>
            <SvgLinearGradient id="analyticsAmbientGrad" x1="0.7" y1="0" x2="0.95" y2="0.95">
              <Stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.45" />
              <Stop offset="55%" stopColor="#0F172A" stopOpacity="0.25" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={380} fill="url(#analyticsAmbientGrad)" />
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
        {/* HEADER: Back Button + Analytics Icon & Title + Calendar Btn  */}
        {/* ============================================================ */}
        <View style={styles.header}>
          {/* Back Button */}
          <TouchableOpacity
            style={styles.headerSquareBtn}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={22} color="#F5F7FF" />
          </TouchableOpacity>

          {/* Title Row with Circular Neon Badge */}
          <View style={styles.headerCenterRow}>
            <View style={styles.analyticsIconBadge}>
              <Ionicons name="bar-chart" size={20} color="#38BDF8" />
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Finance Analytics</Text>
              <Text style={styles.headerSubtitle}>Understand your money</Text>
            </View>
          </View>

          {/* Calendar Button */}
          <TouchableOpacity
            style={styles.headerSquareBtn}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Calendar period"
          >
            <Ionicons name="calendar-outline" size={20} color="#F5F7FF" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* MONTH SELECTOR PILL                                          */}
        {/* ============================================================ */}
        <View style={styles.monthSelectorPill}>
          <TouchableOpacity
            onPress={handlePrevMonth}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-back" size={16} color="#A7ADBD" />
          </TouchableOpacity>

          <View style={styles.monthTextWrapper}>
            <Text style={styles.monthTitle}>{months[currentMonthIndex]}</Text>
            <Text style={styles.monthSubtitle}>This month</Text>
          </View>

          <TouchableOpacity
            onPress={handleNextMonth}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-forward" size={16} color="#A7ADBD" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* CARD 1: FINANCIAL OVERVIEW (3 Columns)                       */}
        {/* ============================================================ */}
        <View style={styles.glassCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Financial Overview</Text>
            <Ionicons name="information-circle-outline" size={18} color="#64748B" />
          </View>

          <View style={styles.overviewColumnsRow}>
            {/* Column 1: Income */}
            <View style={styles.overviewCol}>
              <View style={[styles.colIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                <Ionicons name="arrow-down" size={14} color="#34D399" />
              </View>
              <Text style={[styles.overviewAmount, { color: '#34D399' }]}>₹78,500</Text>
              <Text style={styles.overviewLabel}>Income</Text>
            </View>

            <View style={styles.colVerticalDivider} />

            {/* Column 2: Expenses */}
            <View style={styles.overviewCol}>
              <View style={[styles.colIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="arrow-up" size={14} color="#C084FC" />
              </View>
              <Text style={[styles.overviewAmount, { color: '#C084FC' }]}>₹46,280</Text>
              <Text style={styles.overviewLabel}>Expenses</Text>
            </View>

            <View style={styles.colVerticalDivider} />

            {/* Column 3: Savings */}
            <View style={styles.overviewCol}>
              <View style={[styles.colIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="wallet-outline" size={14} color="#38BDF8" />
              </View>
              <Text style={[styles.overviewAmount, { color: '#38BDF8' }]}>₹32,220</Text>
              <Text style={styles.overviewLabel}>Savings</Text>
            </View>
          </View>

          <View style={styles.cardHorizontalDivider} />

          {/* Savings Rate Pill / Text */}
          <View style={styles.savingsRateRow}>
            <Text style={styles.savingsRateText}>↑ 12.4% savings rate</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* CARD 2: MONTHLY CASH FLOW (Line Chart)                       */}
        {/* ============================================================ */}
        <View style={styles.glassCard}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Monthly Cash Flow</Text>
            <View style={styles.chartLegendRow}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#34D399' }]} />
                <Text style={styles.legendLabel}>Income</Text>
              </View>
              <View style={[styles.legendItem, { marginLeft: 12 }]}>
                <View style={[styles.legendDot, { backgroundColor: '#A855F7' }]} />
                <Text style={styles.legendLabel}>Expenses</Text>
              </View>
            </View>
          </View>

          {/* Line Chart Component via SVG */}
          <View style={styles.chartContainer}>
            <Svg width="100%" height={150} viewBox="0 0 320 150">
              {/* Y Axis Grid lines */}
              <Line x1="32" y1="15" x2="310" y2="15" stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="3 3" />
              <Line x1="32" y1="42" x2="310" y2="42" stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="3 3" />
              <Line x1="32" y1="70" x2="310" y2="70" stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="3 3" />
              <Line x1="32" y1="98" x2="310" y2="98" stroke="rgba(255, 255, 255, 0.05)" strokeDasharray="3 3" />
              <Line x1="32" y1="125" x2="310" y2="125" stroke="rgba(255, 255, 255, 0.12)" />

              {/* Vertical Dashed Grid Columns */}
              <Line x1="50" y1="10" x2="50" y2="125" stroke="rgba(255, 255, 255, 0.04)" strokeDasharray="2 3" />
              <Line x1="100" y1="10" x2="100" y2="125" stroke="rgba(255, 255, 255, 0.04)" strokeDasharray="2 3" />
              <Line x1="150" y1="10" x2="150" y2="125" stroke="rgba(255, 255, 255, 0.04)" strokeDasharray="2 3" />
              <Line x1="210" y1="10" x2="210" y2="125" stroke="rgba(255, 255, 255, 0.04)" strokeDasharray="2 3" />
              <Line x1="260" y1="10" x2="260" y2="125" stroke="rgba(255, 255, 255, 0.04)" strokeDasharray="2 3" />
              <Line x1="300" y1="10" x2="300" y2="125" stroke="rgba(255, 255, 255, 0.04)" strokeDasharray="2 3" />

              {/* Income Line: Green (38K -> 61K -> 50K -> 74K -> 58K -> 67K) */}
              {/* Coordinates mapped to graph viewport */}
              <Path
                d="M 50 78 L 100 44 L 150 58 L 210 24 L 260 48 L 300 34"
                fill="none"
                stroke="#34D399"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Income Line Dots */}
              <Circle cx="50" cy="78" r="3.5" fill="#34D399" stroke="#020409" strokeWidth="1.2" />
              <Circle cx="100" cy="44" r="3.5" fill="#34D399" stroke="#020409" strokeWidth="1.2" />
              <Circle cx="150" cy="58" r="3.5" fill="#34D399" stroke="#020409" strokeWidth="1.2" />
              <Circle cx="210" cy="24" r="4.5" fill="#A7F3D0" stroke="#10B981" strokeWidth="1.5" />
              <Circle cx="260" cy="48" r="3.5" fill="#34D399" stroke="#020409" strokeWidth="1.2" />
              <Circle cx="300" cy="34" r="3.5" fill="#34D399" stroke="#020409" strokeWidth="1.2" />

              {/* Expenses Line: Purple (15K -> 28K -> 21K -> 35K -> 22K -> 18K) */}
              <Path
                d="M 50 108 L 100 90 L 150 99 L 210 80 L 260 98 L 300 104"
                fill="none"
                stroke="#A855F7"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Expenses Line Dots */}
              <Circle cx="50" cy="108" r="3.5" fill="#C084FC" stroke="#020409" strokeWidth="1.2" />
              <Circle cx="100" cy="90" r="3.5" fill="#C084FC" stroke="#020409" strokeWidth="1.2" />
              <Circle cx="150" cy="99" r="3.5" fill="#C084FC" stroke="#020409" strokeWidth="1.2" />
              <Circle cx="210" cy="80" r="4.5" fill="#E9D5FF" stroke="#8B5CF6" strokeWidth="1.5" />
              <Circle cx="260" cy="98" r="3.5" fill="#C084FC" stroke="#020409" strokeWidth="1.2" />
              <Circle cx="300" cy="104" r="3.5" fill="#C084FC" stroke="#020409" strokeWidth="1.2" />
            </Svg>

            {/* Y Axis Labels (Left Side) */}
            <View style={styles.yAxisLabels}>
              <Text style={styles.axisLabel}>80K</Text>
              <Text style={styles.axisLabel}>60K</Text>
              <Text style={styles.axisLabel}>40K</Text>
              <Text style={styles.axisLabel}>20K</Text>
              <Text style={styles.axisLabel}>0</Text>
            </View>

            {/* X Axis Labels (Bottom) */}
            <View style={styles.xAxisLabels}>
              <Text style={styles.axisLabel}>Week 1</Text>
              <Text style={styles.axisLabel}>Week 2</Text>
              <Text style={styles.axisLabel}>Week 3</Text>
              <Text style={styles.axisLabel}>Week 4</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* CARD 3: SPENDING BY CATEGORY (Donut + Legend + Progress)     */}
        {/* ============================================================ */}
        <View style={styles.glassCard}>
          <Text style={styles.cardTitle}>Spending by Category</Text>

          {/* Top Section: Donut Chart + Category Legend Table */}
          <View style={styles.donutAndLegendRow}>
            {/* Donut Chart */}
            <View style={styles.donutContainer}>
              <Svg width={120} height={120} viewBox="0 0 120 120">
                <G rotation="-90" origin="60, 60">
                  {donutSlices.map((slice, i) => (
                    <Circle
                      key={i}
                      cx="60"
                      cy="60"
                      r={donutRadius}
                      fill="none"
                      stroke={slice.color}
                      strokeWidth="15"
                      strokeDasharray={slice.strokeDasharray}
                      strokeDashoffset={slice.strokeDashoffset}
                      strokeLinecap="round"
                    />
                  ))}
                </G>
              </Svg>
              {/* Donut Center Text */}
              <View style={styles.donutCenterWrapper}>
                <Text style={styles.donutCenterAmount}>₹46,280</Text>
                <Text style={styles.donutCenterSubtitle}>Total spent</Text>
              </View>
            </View>

            {/* Category Legend Rows */}
            <View style={styles.categoryLegendTable}>
              {categorySegments.map((item, idx) => (
                <View key={idx} style={styles.categoryLegendRow}>
                  <View style={[styles.catDot, { backgroundColor: item.color }]} />
                  <Text style={styles.catName}>{item.name}</Text>
                  <Text style={styles.catPercent}>{item.percent}%</Text>
                  <Text style={styles.catAmount}>₹{item.amount.toLocaleString('en-IN')}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.cardHorizontalDivider} />

          {/* Bottom Section: 3 Category Progress Bars */}
          <View style={styles.categoryProgressBarsContainer}>
            {categorySegments.slice(0, 3).map((item, idx) => (
              <View key={idx} style={styles.categoryProgressRow}>
                <View style={[styles.catIconCircle, { backgroundColor: `${item.color}25` }]}>
                  <Ionicons name={item.icon as any} size={15} color={item.color} />
                </View>
                <Text style={styles.catProgressName}>{item.name}</Text>
                <View style={styles.catProgressBarTrack}>
                  <View
                    style={[
                      styles.catProgressBarFill,
                      { width: `${item.percent * 2.5}%`, backgroundColor: item.color },
                    ]}
                  />
                </View>
                <Text style={styles.catProgressAmount}>₹{item.amount.toLocaleString('en-IN')}</Text>
                <Text style={styles.catProgressPercent}>{item.percent}%</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ============================================================ */}
        {/* CARD 4: BUDGET OVERVIEW                                      */}
        {/* ============================================================ */}
        <View style={styles.glassCard}>
          <Text style={styles.cardTitle}>Budget Overview</Text>

          {/* Budget Top Metric Row with Circular Progress Ring */}
          <View style={styles.budgetTopRow}>
            {/* Wallet Icon Badge */}
            <View style={styles.budgetWalletBadge}>
              <Ionicons name="wallet" size={22} color="#C084FC" />
            </View>

            {/* Monthly Budget Column */}
            <View style={styles.budgetCol}>
              <Text style={styles.budgetHeroAmount}>₹56,000</Text>
              <Text style={styles.budgetSubLabel}>Monthly budget</Text>
            </View>

            {/* Spent Column */}
            <View style={styles.budgetCol}>
              <Text style={[styles.budgetAmountSmall, { color: '#C084FC' }]}>₹46,280</Text>
              <Text style={styles.budgetSubLabel}>Spent</Text>
            </View>

            {/* Remaining Column */}
            <View style={styles.budgetCol}>
              <Text style={[styles.budgetAmountSmall, { color: '#38BDF8' }]}>₹9,720</Text>
              <Text style={styles.budgetSubLabel}>Remaining</Text>
            </View>

            {/* 82% Used Circular Ring Badge */}
            <View style={styles.budgetRingContainer}>
              <Svg width={54} height={54} viewBox="0 0 54 54">
                <Circle
                  cx="27"
                  cy="27"
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.08)"
                  strokeWidth="4.5"
                />
                <G rotation="-90" origin="27, 27">
                  <Circle
                    cx="27"
                    cy="27"
                    r={ringRadius}
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="4.5"
                    strokeDasharray={ringDasharray}
                    strokeLinecap="round"
                  />
                </G>
              </Svg>
              <View style={styles.budgetRingTextWrapper}>
                <Text style={styles.budgetRingPercent}>82%</Text>
                <Text style={styles.budgetRingUsed}>used</Text>
              </View>
            </View>
          </View>

          {/* Overall Horizontal Budget Gradient Progress Bar */}
          <View style={styles.overallBudgetTrack}>
            <View style={[styles.overallBudgetFill, { width: '82%' }]} />
          </View>

          <View style={styles.cardHorizontalDivider} />

          {/* 3 Budget Category Rows */}
          <View style={styles.budgetCategoriesList}>
            {/* Row 1: Food */}
            <View style={styles.budgetCategoryRow}>
              <View style={[styles.catIconCircle, { backgroundColor: 'rgba(56, 189, 248, 0.2)' }]}>
                <Ionicons name="restaurant-outline" size={14} color="#38BDF8" />
              </View>
              <View style={styles.budgetCatInfo}>
                <View style={styles.budgetCatHeader}>
                  <Text style={styles.budgetCatName}>Food</Text>
                  <Text style={styles.budgetCatLimits}>₹12,960 / ₹15,000</Text>
                  <Text style={[styles.budgetCatPercent, { color: '#F59E0B' }]}>86%</Text>
                </View>
                <View style={styles.budgetCatProgressTrack}>
                  <View style={[styles.budgetCatProgressFill, { width: '86%', backgroundColor: '#F59E0B' }]} />
                </View>
              </View>
            </View>

            <View style={styles.budgetRowDivider} />

            {/* Row 2: Bills */}
            <View style={styles.budgetCategoryRow}>
              <View style={[styles.catIconCircle, { backgroundColor: 'rgba(168, 85, 247, 0.2)' }]}>
                <Ionicons name="document-text-outline" size={14} color="#A855F7" />
              </View>
              <View style={styles.budgetCatInfo}>
                <View style={styles.budgetCatHeader}>
                  <Text style={styles.budgetCatName}>Bills</Text>
                  <Text style={styles.budgetCatLimits}>₹10,180 / ₹12,000</Text>
                  <Text style={[styles.budgetCatPercent, { color: '#C084FC' }]}>85%</Text>
                </View>
                <View style={styles.budgetCatProgressTrack}>
                  <View style={[styles.budgetCatProgressFill, { width: '85%', backgroundColor: '#A855F7' }]} />
                </View>
              </View>
            </View>

            <View style={styles.budgetRowDivider} />

            {/* Row 3: Transport */}
            <View style={styles.budgetCategoryRow}>
              <View style={[styles.catIconCircle, { backgroundColor: 'rgba(34, 211, 238, 0.2)' }]}>
                <Ionicons name="car-outline" size={14} color="#22D3EE" />
              </View>
              <View style={styles.budgetCatInfo}>
                <View style={styles.budgetCatHeader}>
                  <Text style={styles.budgetCatName}>Transport</Text>
                  <Text style={styles.budgetCatLimits}>₹8,340 / ₹10,000</Text>
                  <Text style={[styles.budgetCatPercent, { color: '#22D3EE' }]}>83%</Text>
                </View>
                <View style={styles.budgetCatProgressTrack}>
                  <View style={[styles.budgetCatProgressFill, { width: '83%', backgroundColor: '#22D3EE' }]} />
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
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
    height: 380,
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
  analyticsIconBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    borderWidth: 1.5,
    borderColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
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
    fontSize: 12.5,
    color: '#9CA6B8',
    marginTop: 1,
  },

  /* Month Selector Pill */
  monthSelectorPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 8,
    width: '72%',
    marginBottom: 14,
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
    fontSize: 11,
    color: '#38BDF8',
    fontWeight: '500',
    marginTop: 1,
  },

  /* Base Glass Card */
  glassCard: {
    borderRadius: 20,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 16,
    marginBottom: 14,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F5F7FF',
    letterSpacing: -0.2,
  },
  cardHorizontalDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    marginVertical: 12,
  },

  /* Financial Overview Columns */
  overviewColumnsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overviewCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colIconBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  overviewAmount: {
    fontSize: 18.5,
    fontWeight: '700',
    letterSpacing: -0.3,
    marginBottom: 2,
  },
  overviewLabel: {
    fontSize: 12,
    color: '#9CA6B8',
    fontWeight: '500',
  },
  colVerticalDivider: {
    width: 1,
    height: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  savingsRateRow: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  savingsRateText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#34D399',
  },

  /* Cash Flow Chart */
  chartLegendRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 5,
  },
  legendLabel: {
    fontSize: 11.5,
    color: '#9CA6B8',
  },
  chartContainer: {
    position: 'relative',
    height: 150,
    marginTop: 4,
  },
  yAxisLabels: {
    position: 'absolute',
    left: 0,
    top: 4,
    height: 125,
    justifyContent: 'space-between',
  },
  xAxisLabels: {
    position: 'absolute',
    left: 42,
    right: 15,
    bottom: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  axisLabel: {
    fontSize: 10,
    color: '#64748B',
    fontWeight: '500',
  },

  /* Spending by Category */
  donutAndLegendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  donutContainer: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  donutCenterWrapper: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutCenterAmount: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  donutCenterSubtitle: {
    fontSize: 10,
    color: '#9CA6B8',
    marginTop: 1,
  },
  categoryLegendTable: {
    flex: 1,
    marginLeft: 14,
    gap: 6,
  },
  categoryLegendRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  catDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    marginRight: 6,
  },
  catName: {
    fontSize: 12,
    color: '#F5F7FF',
    fontWeight: '500',
    width: 62,
  },
  catPercent: {
    fontSize: 12,
    color: '#9CA6B8',
    fontWeight: '500',
    width: 34,
    textAlign: 'right',
  },
  catAmount: {
    fontSize: 12,
    color: '#F5F7FF',
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  categoryProgressBarsContainer: {
    gap: 10,
  },
  categoryProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  catIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  catProgressName: {
    fontSize: 12.5,
    color: '#F5F7FF',
    fontWeight: '500',
    width: 62,
  },
  catProgressBarTrack: {
    flex: 1,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    marginHorizontal: 8,
  },
  catProgressBarFill: {
    height: '100%',
    borderRadius: 2.5,
  },
  catProgressAmount: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F5F7FF',
    width: 55,
    textAlign: 'right',
  },
  catProgressPercent: {
    fontSize: 12,
    color: '#9CA6B8',
    width: 32,
    textAlign: 'right',
  },

  /* Budget Overview */
  budgetTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  budgetWalletBadge: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(139, 92, 246, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  budgetCol: {
    flex: 1,
    justifyContent: 'center',
  },
  budgetHeroAmount: {
    fontSize: 17,
    fontWeight: '700',
    color: '#F5F7FF',
    letterSpacing: -0.3,
  },
  budgetAmountSmall: {
    fontSize: 14.5,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  budgetSubLabel: {
    fontSize: 10.5,
    color: '#9CA6B8',
    marginTop: 1,
  },
  budgetRingContainer: {
    width: 54,
    height: 54,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginLeft: 4,
  },
  budgetRingTextWrapper: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  budgetRingPercent: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#F59E0B',
  },
  budgetRingUsed: {
    fontSize: 8.5,
    color: '#9CA6B8',
  },
  overallBudgetTrack: {
    height: 7,
    borderRadius: 3.5,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    marginBottom: 4,
  },
  overallBudgetFill: {
    height: '100%',
    backgroundColor: '#8B5CF6',
    borderRadius: 3.5,
  },
  budgetCategoriesList: {
    gap: 8,
  },
  budgetCategoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  budgetCatInfo: {
    flex: 1,
    marginLeft: 8,
  },
  budgetCatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  budgetCatName: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  budgetCatLimits: {
    fontSize: 11.5,
    color: '#9CA6B8',
  },
  budgetCatPercent: {
    fontSize: 12,
    fontWeight: '700',
  },
  budgetCatProgressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
  },
  budgetCatProgressFill: {
    height: '100%',
    borderRadius: 2,
  },
  budgetRowDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    marginVertical: 4,
  },
});
