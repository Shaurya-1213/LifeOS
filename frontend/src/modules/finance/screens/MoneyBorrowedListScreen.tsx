import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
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
} from 'react-native-svg';

import { useMoneyBorrowed } from '../hooks/useFinance';

// Types for Borrowed / Debt Records
export interface BorrowedPersonRecord {
  id: string;
  name: string;
  initials: string;
  borrowedDateStr: string;
  dueDateStr: string;
  totalAmount: number;
  repaidAmount: number;
  outstandingAmount: number;
  statusText: string;
  statusType: 'due-soon' | 'due-today' | 'overdue' | 'settled';
  avatarBg: string;
  avatarBorder: string;
  avatarTextColor: string;
}

export interface RecentRepaymentItem {
  id: string;
  personName: string;
  initials: string;
  repaidAmount: number;
  dateStr: string;
  paymentMethod: string;
  avatarBg: string;
  avatarBorder: string;
  avatarTextColor: string;
}

const INITIAL_BORROWED_RECORDS: BorrowedPersonRecord[] = [
  {
    id: 'borrowed_1',
    name: 'Aditya Singh',
    initials: 'AS',
    borrowedDateStr: 'Aug 08',
    dueDateStr: 'Aug 28',
    totalAmount: 8000,
    repaidAmount: 2000,
    outstandingAmount: 6000,
    statusText: 'Due in 3 days',
    statusType: 'due-soon',
    avatarBg: 'rgba(168, 85, 247, 0.18)',
    avatarBorder: 'rgba(168, 85, 247, 0.45)',
    avatarTextColor: '#C084FC',
  },
  {
    id: 'borrowed_2',
    name: 'Rahul Kumar',
    initials: 'RK',
    borrowedDateStr: 'Aug 02',
    dueDateStr: 'Aug 25',
    totalAmount: 4500,
    repaidAmount: 0,
    outstandingAmount: 4500,
    statusText: 'Due today',
    statusType: 'due-today',
    avatarBg: 'rgba(52, 211, 153, 0.18)',
    avatarBorder: 'rgba(52, 211, 153, 0.45)',
    avatarTextColor: '#34D399',
  },
  {
    id: 'borrowed_3',
    name: 'Neha Patel',
    initials: 'NP',
    borrowedDateStr: 'Jul 18',
    dueDateStr: 'Aug 20',
    totalAmount: 5000,
    repaidAmount: 1500,
    outstandingAmount: 3500,
    statusText: 'Overdue',
    statusType: 'overdue',
    avatarBg: 'rgba(248, 113, 113, 0.18)',
    avatarBorder: 'rgba(248, 113, 113, 0.45)',
    avatarTextColor: '#F87171',
  },
  {
    id: 'borrowed_4',
    name: 'Aman Mehta',
    initials: 'AM',
    borrowedDateStr: 'Jul 10',
    dueDateStr: 'Sep 02',
    totalAmount: 6000,
    repaidAmount: 2000,
    outstandingAmount: 4000,
    statusText: 'Due in 8 days',
    statusType: 'due-soon',
    avatarBg: 'rgba(59, 130, 246, 0.18)',
    avatarBorder: 'rgba(59, 130, 246, 0.45)',
    avatarTextColor: '#60A5FA',
  },
];

const RECENT_REPAYMENTS: RecentRepaymentItem[] = [
  {
    id: 'rep_1',
    personName: 'Aditya Singh',
    initials: 'AS',
    repaidAmount: 2000,
    dateStr: 'Aug 18',
    paymentMethod: 'UPI',
    avatarBg: 'rgba(168, 85, 247, 0.18)',
    avatarBorder: 'rgba(168, 85, 247, 0.45)',
    avatarTextColor: '#C084FC',
  },
  {
    id: 'rep_2',
    personName: 'Neha Patel',
    initials: 'NP',
    repaidAmount: 1500,
    dateStr: 'Aug 12',
    paymentMethod: 'Bank Transfer',
    avatarBg: 'rgba(248, 113, 113, 0.18)',
    avatarBorder: 'rgba(248, 113, 113, 0.45)',
    avatarTextColor: '#F87171',
  },
];

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'outstanding', label: 'Outstanding' },
  { id: 'due-soon', label: 'Due Soon' },
  { id: 'overdue', label: 'Overdue' },
  { id: 'settled', label: 'Settled' },
];

export function MoneyBorrowedListScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  // Optional backend hook integration
  const { data: _backendData } = useMoneyBorrowed();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Filtered debts list
  const filteredRecords = useMemo(() => {
    return INITIAL_BORROWED_RECORDS.filter((item) => {
      // Category / Tab filter
      if (selectedFilter === 'outstanding' && item.outstandingAmount <= 0) return false;
      if (selectedFilter === 'due-soon' && item.statusType !== 'due-soon') return false;
      if (selectedFilter === 'due-today' && item.statusType !== 'due-today') return false;
      if (selectedFilter === 'overdue' && item.statusType !== 'overdue') return false;
      if (selectedFilter === 'settled' && item.outstandingAmount > 0) return false;

      // Search Query filter
      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesStatus = item.statusText.toLowerCase().includes(q);
        const matchesInitials = item.initials.toLowerCase().includes(q);
        return matchesName || matchesStatus || matchesInitials;
      }

      return true;
    });
  }, [searchQuery, selectedFilter]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Lighting Glow (Upper Right Indigo Glow) */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={380}>
          <Defs>
            <SvgLinearGradient id="borrowedAmbientGrad" x1="0.7" y1="0" x2="0.95" y2="0.95">
              <Stop offset="0%" stopColor="#312E81" stopOpacity="0.45" />
              <Stop offset="55%" stopColor="#0F172A" stopOpacity="0.25" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={380} fill="url(#borrowedAmbientGrad)" />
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
        keyboardShouldPersistTaps="handled"
      >
        {/* ============================================================ */}
        {/* HEADER: Back Button + Money Borrowed Icon & Title + Add Btn  */}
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
            <View style={styles.moneyBorrowedIconBadge}>
              <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                {/* Coin with rupee dot */}
                <Circle cx="12" cy="7" r="4" stroke="#C084FC" strokeWidth="1.6" fill="rgba(192, 132, 252, 0.25)" />
                <Path
                  d="M11 6h2M11 7.2h2M11.5 5.5v3M11 8.5l1.8 2"
                  stroke="#C084FC"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                {/* Hand silhouette receiving money */}
                <Path
                  d="M3.5 13.5L7 11.5C8 11 9 11.8 9.5 12.8L10.5 15C11 16 12 16.5 13 16.5H19C19.8 16.5 20.5 17.2 20.5 18C20.5 18.8 19.8 19.5 19 19.5H8.5C7.5 19.5 6.5 19 5.8 18.2L3.5 15.5"
                  stroke="#818CF8"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            </View>
            <View style={styles.headerTextWrapper}>
              <Text style={styles.headerTitle}>Money Borrowed</Text>
              <Text style={styles.headerSubtitle}>Track money you owe to others</Text>
            </View>
          </View>

          {/* Add (+) Button */}
          <TouchableOpacity
            style={styles.headerSquareBtn}
            onPress={() => navigation.navigate('AddEditPayment')}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add borrowed debt"
          >
            <Ionicons name="add" size={24} color="#818CF8" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* CARD 1: Money Borrowed Overview (3 Columns)                  */}
        {/* ============================================================ */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewCardTitle}>Money Borrowed Overview</Text>

          <View style={styles.overviewColumnsRow}>
            {/* Column 1: Total Borrowed */}
            <View style={styles.overviewCol}>
              <View style={[styles.colIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="arrow-up" size={14} color="#38BDF8" />
              </View>
              <Text style={[styles.overviewAmount, { color: '#38BDF8' }]}>₹28,000</Text>
              <Text style={styles.overviewLabel}>Total Borrowed</Text>
            </View>

            <View style={styles.colVerticalDivider} />

            {/* Column 2: Repaid */}
            <View style={styles.overviewCol}>
              <View style={[styles.colIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                <Ionicons name="arrow-down" size={14} color="#34D399" />
              </View>
              <Text style={[styles.overviewAmount, { color: '#34D399' }]}>₹10,000</Text>
              <Text style={styles.overviewLabel}>Repaid</Text>
            </View>

            <View style={styles.colVerticalDivider} />

            {/* Column 3: Outstanding */}
            <View style={styles.overviewCol}>
              <View style={[styles.colIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="cash-outline" size={14} color="#C084FC" />
              </View>
              <Text style={[styles.overviewAmount, { color: '#C084FC' }]}>₹18,000</Text>
              <Text style={styles.overviewLabel}>Outstanding</Text>
            </View>
          </View>
        </View>

        {/* ============================================================ */}
        {/* CARD 2: Outstanding Hero Card with Segmented Progress Bar    */}
        {/* ============================================================ */}
        <View style={styles.outstandingCard}>
          <View style={styles.outstandingHeaderRow}>
            <View style={styles.outstandingTextGroup}>
              <Text style={styles.outstandingSectionLabel}>Outstanding</Text>
              <Text style={styles.outstandingHeroAmount}>₹18,000</Text>
              <Text style={styles.outstandingSubtitle}>4 payments remaining</Text>
            </View>

            {/* Neon Person Debt Badge with glowing border */}
            <View style={styles.outstandingPersonBadge}>
              <Svg width={48} height={48} viewBox="0 0 48 48">
                <Defs>
                  <SvgLinearGradient id="debtBadgeGrad" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.4" />
                    <Stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.85" />
                  </SvgLinearGradient>
                </Defs>
                <Circle cx="24" cy="24" r="22" fill="url(#debtBadgeGrad)" stroke="#8B5CF6" strokeWidth="1.5" />
                {/* Person Silhouette */}
                <Circle cx="24" cy="18" r="6" fill="#C084FC" />
                <Path
                  d="M13.5 33.5C13.5 28.5 18 26.5 24 26.5C30 26.5 34.5 28.5 34.5 33.5"
                  stroke="#C084FC"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Small Currency Badge on bottom right */}
                <Circle cx="35" cy="35" r="7" fill="#1E293B" stroke="#A855F7" strokeWidth="1" />
                <Path
                  d="M33 33.5h3.5M33 34.8h3.5M33.5 32.5v4.5M33.5 36.5l2.2 2"
                  stroke="#C084FC"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
              </Svg>
            </View>
          </View>

          {/* Segmented Horizontal Repayment Progress Bar */}
          <View style={styles.segmentedProgressContainer}>
            <View style={[styles.progressSegment, styles.progressSegmentRepaid, { width: '36%' }]} />
            <View style={[styles.progressSegment, styles.progressSegmentOutstanding, { width: '64%' }]} />
          </View>

          {/* Progress Percent Legend */}
          <View style={styles.progressLegendRow}>
            <Text style={styles.legendRepaidText}>₹10,000 Repaid (36%)</Text>
            <Text style={styles.legendOutstandingText}>₹18,000 Outstanding (64%)</Text>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SEARCH BAR                                                   */}
        {/* ============================================================ */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={18} color="#64748B" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search people or debts..."
            placeholderTextColor="#64748B"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="close-circle" size={18} color="#64748B" />
            </TouchableOpacity>
          )}
        </View>

        {/* ============================================================ */}
        {/* FILTER CHIPS (Horizontally Scrollable)                       */}
        {/* ============================================================ */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContainer}
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = selectedFilter === tab.id;
            const isOverdue = tab.id === 'overdue';

            return (
              <TouchableOpacity
                key={tab.id}
                style={[
                  styles.filterChip,
                  isSelected && styles.filterChipSelected,
                  isOverdue && !isSelected && styles.filterChipOverdue,
                ]}
                onPress={() => setSelectedFilter(tab.id)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isSelected && styles.filterChipTextSelected,
                    isOverdue && !isSelected && styles.filterChipTextOverdue,
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* ============================================================ */}
        {/* SECTION: PEOPLE YOU OWE                                      */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>People You Owe</Text>
          <TouchableOpacity
            onPress={() => setSelectedFilter('all')}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.viewAllText}>View all</Text>
          </TouchableOpacity>
        </View>

        {/* Main Continuous Glass Card for Debts */}
        <View style={styles.peopleListCard}>
          {filteredRecords.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="people-outline" size={36} color="#64748B" />
              <Text style={styles.emptyText}>No matching debts found.</Text>
            </View>
          ) : (
            filteredRecords.map((person, index) => {
              const percent = person.totalAmount > 0 ? (person.repaidAmount / person.totalAmount) * 100 : 0;
              const isLast = index === filteredRecords.length - 1;

              // Status dot and text color
              let statusDotColor = '#38BDF8';
              if (person.statusType === 'due-today') statusDotColor = '#F59E0B';
              if (person.statusType === 'overdue') statusDotColor = '#F87171';
              if (person.statusType === 'settled') statusDotColor = '#34D399';

              return (
                <View key={person.id}>
                  <TouchableOpacity
                    style={styles.personRow}
                    onPress={() => navigation.navigate('MoneyBorrowedDetails', { id: person.id })}
                    activeOpacity={0.7}
                  >
                    {/* Left Avatar Badge */}
                    <View
                      style={[
                        styles.avatarBadge,
                        {
                          backgroundColor: person.avatarBg,
                          borderColor: person.avatarBorder,
                        },
                      ]}
                    >
                      <Text style={[styles.avatarText, { color: person.avatarTextColor }]}>
                        {person.initials}
                      </Text>
                    </View>

                    {/* Middle Info Column */}
                    <View style={styles.personInfoColumn}>
                      {/* Name & Outstanding Amount Row */}
                      <View style={styles.personTopRow}>
                        <Text style={styles.personName} numberOfLines={1}>
                          {person.name}
                        </Text>
                        <Text style={styles.personAmount}>
                          ₹{person.outstandingAmount.toLocaleString('en-IN')}
                        </Text>
                      </View>

                      {/* Dates & Status Row */}
                      <View style={styles.personSubRow}>
                        <Text style={styles.personDates}>
                          Borrowed {person.borrowedDateStr} • Due {person.dueDateStr}
                        </Text>
                        <View style={styles.statusBadge}>
                          <View style={[styles.statusDot, { backgroundColor: statusDotColor }]} />
                          <Text style={[styles.statusText, { color: statusDotColor }]}>
                            {person.statusText}
                          </Text>
                        </View>
                      </View>

                      {/* Repayment Progress Bar */}
                      <View style={styles.repaymentProgressTrack}>
                        <View
                          style={[
                            styles.repaymentProgressFill,
                            { width: `${Math.min(percent, 100)}%` },
                          ]}
                        />
                      </View>

                      {/* Repayment Numbers */}
                      <View style={styles.repaymentMetaRow}>
                        <Text style={styles.receivedAmountText}>
                          ₹{person.repaidAmount.toLocaleString('en-IN')} repaid
                        </Text>
                        <Text style={styles.totalAmountText}>
                          of ₹{person.totalAmount.toLocaleString('en-IN')}
                        </Text>
                      </View>
                    </View>

                    {/* Far Right Chevron */}
                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color="#64748B"
                      style={styles.personChevron}
                    />
                  </TouchableOpacity>

                  {!isLast && <View style={styles.personDivider} />}
                </View>
              );
            })
          )}
        </View>

        {/* ============================================================ */}
        {/* SECTION: NEEDS ATTENTION (2 Cards Side-by-Side)              */}
        {/* ============================================================ */}
        <View style={styles.attentionSection}>
          <Text style={styles.attentionSectionTitle}>Needs Attention</Text>

          <View style={styles.attentionCardsRow}>
            {/* Card 1: Due Today (Orange) */}
            <TouchableOpacity
              style={[styles.attentionCard, styles.attentionCardDueToday]}
              onPress={() => setSelectedFilter('due-today')}
              activeOpacity={0.7}
            >
              <View style={styles.attentionCardContent}>
                <View style={[styles.attentionIconBadge, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                  <Ionicons name="calendar" size={16} color="#F59E0B" />
                </View>

                <View style={styles.attentionTextWrapper}>
                  <Text style={[styles.attentionBadgeLabel, { color: '#F59E0B' }]}>Due Today</Text>
                  <Text style={styles.attentionPersonName} numberOfLines={1}>Rahul Kumar</Text>
                  <Text style={[styles.attentionAmountSub, { color: '#F59E0B' }]} numberOfLines={1}>
                    ₹4,500 due today
                  </Text>
                </View>

                <Ionicons name="chevron-forward" size={16} color="#64748B" style={styles.attentionChevron} />
              </View>
            </TouchableOpacity>

            {/* Card 2: Overdue (Red) */}
            <TouchableOpacity
              style={[styles.attentionCard, styles.attentionCardOverdue]}
              onPress={() => setSelectedFilter('overdue')}
              activeOpacity={0.7}
            >
              <View style={styles.attentionCardContent}>
                <View style={[styles.attentionIconBadge, { backgroundColor: 'rgba(248, 113, 113, 0.15)' }]}>
                  <Ionicons name="warning" size={16} color="#F87171" />
                </View>

                <View style={styles.attentionTextWrapper}>
                  <Text style={[styles.attentionBadgeLabel, { color: '#F87171' }]}>Overdue</Text>
                  <Text style={styles.attentionPersonName} numberOfLines={1}>Neha Patel</Text>
                  <Text style={[styles.attentionAmountSub, { color: '#F87171' }]} numberOfLines={1}>
                    ₹3,500 overdue
                  </Text>
                </View>

                <Ionicons name="chevron-forward" size={16} color="#64748B" style={styles.attentionChevron} />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: RECENT REPAYMENTS + SETTLED THIS MONTH               */}
        {/* ============================================================ */}
        <View style={styles.recentAndSettledRow}>
          {/* Left Block: Recent Repayments */}
          <View style={styles.recentRepaymentsBlock}>
            <View style={styles.recentSectionHeader}>
              <Text style={styles.recentSectionTitle}>Recent Repayments</Text>
              <TouchableOpacity activeOpacity={0.7} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Text style={styles.recentViewAllText}>View all</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.recentRepaymentsCard}>
              {RECENT_REPAYMENTS.map((item, index) => {
                const isLast = index === RECENT_REPAYMENTS.length - 1;
                return (
                  <View key={item.id}>
                    <TouchableOpacity
                      style={styles.recentRepaymentRow}
                      activeOpacity={0.7}
                    >
                      <View
                        style={[
                          styles.recentAvatarBadge,
                          {
                            backgroundColor: item.avatarBg,
                            borderColor: item.avatarBorder,
                          },
                        ]}
                      >
                        <Text style={[styles.recentAvatarText, { color: item.avatarTextColor }]}>
                          {item.initials}
                        </Text>
                      </View>

                      <View style={styles.recentInfoWrapper}>
                        <Text style={styles.recentPersonName} numberOfLines={1}>{item.personName}</Text>
                        <Text style={styles.recentRepaidMeta} numberOfLines={1}>
                          ₹{item.repaidAmount.toLocaleString('en-IN')} repaid
                        </Text>
                        <Text style={styles.recentMethodMeta} numberOfLines={1}>
                          {item.dateStr} • {item.paymentMethod}
                        </Text>
                      </View>

                      <View style={styles.recentAmountWrapper}>
                        <Text style={styles.recentAmountText}>
                          − ₹{item.repaidAmount.toLocaleString('en-IN')}
                        </Text>
                        <Ionicons name="chevron-forward" size={14} color="#64748B" style={{ marginTop: 2 }} />
                      </View>
                    </TouchableOpacity>
                    {!isLast && <View style={styles.recentDivider} />}
                  </View>
                );
              })}
            </View>
          </View>

          {/* Right Block: Settled This Month */}
          <View style={styles.settledBlock}>
            <View style={styles.settledHeaderSpacer}>
              <Text style={styles.settledBlockHeaderTitle}>Settled This Month</Text>
              <Text style={styles.settledAmountTop}>₹6,500</Text>
            </View>

            <TouchableOpacity
              style={styles.settledSideCard}
              onPress={() => setSelectedFilter('settled')}
              activeOpacity={0.7}
            >
              <View style={styles.settledSideCheckBadge}>
                <Ionicons name="checkmark" size={16} color="#34D399" />
              </View>
              <Text style={styles.settledSideSubtitle}>2 debts cleared</Text>
              <Ionicons name="chevron-forward" size={16} color="#64748B" style={styles.settledSideChevron} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ============================================================ */}
        {/* SECTION: QUICK ACTIONS                                       */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.quickActionsTitle}>Quick Actions</Text>

          <View style={styles.quickActionsGrid}>
            {/* Action 1: + Add Money Borrowed */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('AddEditPayment')}
              activeOpacity={0.7}
            >
              <View style={styles.quickActionIconBox}>
                <Ionicons name="person-add-outline" size={22} color="#C084FC" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={2}>
                + Add Money{'\n'}Borrowed
              </Text>
            </TouchableOpacity>

            {/* Action 2: Record Repayment */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('AddEditPayment')}
              activeOpacity={0.7}
            >
              <View style={styles.quickActionIconBox}>
                <Ionicons name="wallet-outline" size={22} color="#34D399" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={2}>
                Record{'\n'}Repayment
              </Text>
            </TouchableOpacity>

            {/* Action 3: Reminders */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('NotificationCenter')}
              activeOpacity={0.7}
            >
              <View style={styles.quickActionIconBox}>
                <Ionicons name="alarm-outline" size={22} color="#C084FC" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={2}>
                Reminders
              </Text>
            </TouchableOpacity>

            {/* Action 4: Report */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('FinanceAnalytics')}
              activeOpacity={0.7}
            >
              <View style={styles.quickActionIconBox}>
                <Ionicons name="document-text-outline" size={22} color="#F59E0B" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={2}>
                Report
              </Text>
            </TouchableOpacity>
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
    marginBottom: 16,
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
  moneyBorrowedIconBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(26, 16, 50, 0.9)',
    borderWidth: 1.5,
    borderColor: '#8B5CF6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    shadowColor: '#8B5CF6',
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

  /* Overview Card (3 Columns) */
  overviewCard: {
    borderRadius: 20,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 16,
    marginBottom: 14,
  },
  overviewCardTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 14,
  },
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

  /* Outstanding Card */
  outstandingCard: {
    borderRadius: 20,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    padding: 18,
    marginBottom: 14,
  },
  outstandingHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  outstandingTextGroup: {
    flex: 1,
  },
  outstandingSectionLabel: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#94A3B8',
    marginBottom: 4,
  },
  outstandingHeroAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#A78BFA',
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  outstandingSubtitle: {
    fontSize: 13,
    color: '#94A3B8',
  },
  outstandingPersonBadge: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
  },
  segmentedProgressContainer: {
    height: 7,
    borderRadius: 3.5,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressSegment: {
    height: '100%',
  },
  progressSegmentRepaid: {
    backgroundColor: '#34D399',
    borderTopLeftRadius: 3.5,
    borderBottomLeftRadius: 3.5,
  },
  progressSegmentOutstanding: {
    backgroundColor: '#6366F1',
    borderTopRightRadius: 3.5,
    borderBottomRightRadius: 3.5,
  },
  progressLegendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  legendRepaidText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#34D399',
  },
  legendOutstandingText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#818CF8',
  },

  /* Search Bar */
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 24,
    paddingHorizontal: 14,
    height: 46,
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#F5F7FF',
    fontSize: 14,
    paddingVertical: 0,
  },

  /* Filter Chips */
  filterScrollContainer: {
    paddingVertical: 4,
    gap: 8,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(12, 18, 28, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  filterChipSelected: {
    borderColor: '#3B82F6',
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
  },
  filterChipOverdue: {
    borderColor: 'rgba(248, 113, 113, 0.3)',
  },
  filterChipText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#94A3B8',
  },
  filterChipTextSelected: {
    color: '#38BDF8',
    fontWeight: '600',
  },
  filterChipTextOverdue: {
    color: '#F87171',
  },

  /* Section Header */
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionHeaderTitle: {
    fontSize: 17.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  viewAllText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#38BDF8',
  },

  /* People List Card */
  peopleListCard: {
    borderRadius: 20,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginBottom: 14,
  },
  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  avatarBadge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1.2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '700',
  },
  personInfoColumn: {
    flex: 1,
    justifyContent: 'center',
  },
  personTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  personName: {
    fontSize: 15.5,
    fontWeight: '600',
    color: '#F5F7FF',
    flex: 1,
    marginRight: 8,
  },
  personAmount: {
    fontSize: 16.5,
    fontWeight: '700',
    color: '#F5F7FF',
  },
  personSubRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  personDates: {
    fontSize: 12,
    color: '#94A3B8',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  repaymentProgressTrack: {
    height: 3.5,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    marginBottom: 6,
  },
  repaymentProgressFill: {
    height: '100%',
    backgroundColor: '#34D399',
    borderRadius: 2,
  },
  repaymentMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  receivedAmountText: {
    fontSize: 11.5,
    color: '#34D399',
    fontWeight: '500',
  },
  totalAmountText: {
    fontSize: 11.5,
    color: '#94A3B8',
  },
  personChevron: {
    marginLeft: 10,
  },
  personDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },

  /* Empty State */
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
  },

  /* Needs Attention Section */
  attentionSection: {
    marginBottom: 14,
  },
  attentionSectionTitle: {
    fontSize: 16.5,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 10,
  },
  attentionCardsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  attentionCard: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    padding: 12,
  },
  attentionCardDueToday: {
    borderColor: 'rgba(245, 158, 11, 0.35)',
  },
  attentionCardOverdue: {
    borderColor: 'rgba(248, 113, 113, 0.35)',
  },
  attentionCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attentionIconBadge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  attentionTextWrapper: {
    flex: 1,
  },
  attentionBadgeLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 1,
  },
  attentionPersonName: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  attentionAmountSub: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 1,
  },
  attentionChevron: {
    marginLeft: 4,
  },

  /* Recent Repayments + Settled Side by Side Row */
  recentAndSettledRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  recentRepaymentsBlock: {
    flex: 1.35,
  },
  recentSectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  recentSectionTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  recentViewAllText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#38BDF8',
  },
  recentRepaymentsCard: {
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  recentRepaymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  recentAvatarBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  recentAvatarText: {
    fontSize: 11,
    fontWeight: '700',
  },
  recentInfoWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  recentPersonName: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  recentRepaidMeta: {
    fontSize: 10.5,
    color: '#34D399',
    fontWeight: '500',
  },
  recentMethodMeta: {
    fontSize: 10,
    color: '#94A3B8',
  },
  recentAmountWrapper: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginLeft: 6,
  },
  recentAmountText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#34D399',
  },
  recentDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },

  /* Settled Side Block */
  settledBlock: {
    flex: 0.95,
  },
  settledHeaderSpacer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  settledBlockHeaderTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  settledAmountTop: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#34D399',
  },
  settledSideCard: {
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 10,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  settledSideCheckBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(52, 211, 153, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  settledSideSubtitle: {
    fontSize: 11.5,
    color: '#94A3B8',
    flex: 1,
  },
  settledSideChevron: {
    marginLeft: 4,
  },

  /* Quick Actions */
  quickActionsSection: {
    marginBottom: 10,
  },
  quickActionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 12,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  quickActionCard: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.82)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    paddingVertical: 14,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionIconBox: {
    marginBottom: 8,
  },
  quickActionLabel: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#E2E8F0',
    textAlign: 'center',
  },
});
