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
  G,
} from 'react-native-svg';

import { useMoneyLent } from '../hooks/useFinance';

// Types for Lent Records
export interface LentPersonRecord {
  id: string;
  name: string;
  initials: string;
  lentDateStr: string;
  dueDateStr: string;
  totalAmount: number;
  receivedAmount: number;
  statusText: string;
  statusType: 'due-soon' | 'due-today' | 'overdue' | 'settled';
  avatarBg: string;
  avatarBorder: string;
  avatarTextColor: string;
}

const INITIAL_LENT_RECORDS: LentPersonRecord[] = [
  {
    id: 'lent_1',
    name: 'Aditya Singh',
    initials: 'AS',
    lentDateStr: 'Aug 10',
    dueDateStr: 'Aug 30',
    totalAmount: 8000,
    receivedAmount: 2000,
    statusText: 'Due in 5 days',
    statusType: 'due-soon',
    avatarBg: 'rgba(168, 85, 247, 0.18)',
    avatarBorder: 'rgba(168, 85, 247, 0.45)',
    avatarTextColor: '#C084FC',
  },
  {
    id: 'lent_2',
    name: 'Rahul Kumar',
    initials: 'RK',
    lentDateStr: 'Aug 05',
    dueDateStr: 'Aug 25',
    totalAmount: 6500,
    receivedAmount: 0,
    statusText: 'Due today',
    statusType: 'due-today',
    avatarBg: 'rgba(52, 211, 153, 0.18)',
    avatarBorder: 'rgba(52, 211, 153, 0.45)',
    avatarTextColor: '#34D399',
  },
  {
    id: 'lent_3',
    name: 'Neha Patel',
    initials: 'NP',
    lentDateStr: 'Jul 20',
    dueDateStr: 'Aug 20',
    totalAmount: 4500,
    receivedAmount: 1000,
    statusText: 'Overdue',
    statusType: 'overdue',
    avatarBg: 'rgba(248, 113, 113, 0.18)',
    avatarBorder: 'rgba(248, 113, 113, 0.45)',
    avatarTextColor: '#F87171',
  },
  {
    id: 'lent_4',
    name: 'Aman Mehta',
    initials: 'AM',
    lentDateStr: 'Jul 12',
    dueDateStr: 'Sep 05',
    totalAmount: 5000,
    receivedAmount: 1000,
    statusText: 'Due in 11 days',
    statusType: 'due-soon',
    avatarBg: 'rgba(59, 130, 246, 0.18)',
    avatarBorder: 'rgba(59, 130, 246, 0.45)',
    avatarTextColor: '#60A5FA',
  },
];

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'outstanding', label: 'Outstanding' },
  { id: 'due-soon', label: 'Due Soon' },
  { id: 'overdue', label: 'Overdue' },
  { id: 'settled', label: 'Settled' },
];

export function MoneyLentListScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  // Optional backend hook integration (gracefully falls back to exact mockup data)
  const { data: _backendData } = useMoneyLent();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Filtered loan list
  const filteredRecords = useMemo(() => {
    return INITIAL_LENT_RECORDS.filter((item) => {
      // Category / Tab filter
      if (selectedFilter === 'outstanding' && item.receivedAmount >= item.totalAmount) return false;
      if (selectedFilter === 'due-soon' && item.statusType !== 'due-soon') return false;
      if (selectedFilter === 'due-today' && item.statusType !== 'due-today') return false;
      if (selectedFilter === 'overdue' && item.statusType !== 'overdue') return false;
      if (selectedFilter === 'settled' && item.receivedAmount < item.totalAmount) return false;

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

      {/* Atmospheric Ambient Lighting Glow */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={380}>
          <Defs>
            <SvgLinearGradient id="lentAmbientGrad" x1="0.7" y1="0" x2="0.95" y2="0.95">
              <Stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.45" />
              <Stop offset="55%" stopColor="#0F172A" stopOpacity="0.25" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={380} fill="url(#lentAmbientGrad)" />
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
        {/* HEADER: Back Button + Money Lent Icon & Title + Add Button   */}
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
            <View style={styles.moneyLentIconBadge}>
              <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                {/* Coin with rupee dot */}
                <Circle cx="12" cy="7" r="4" stroke="#38BDF8" strokeWidth="1.6" fill="rgba(56, 189, 248, 0.25)" />
                <Path
                  d="M11 6h2M11 7.2h2M11.5 5.5v3M11 8.5l1.8 2"
                  stroke="#38BDF8"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                {/* Hand silhouette holding coin */}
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
              <Text style={styles.headerTitle}>Money Lent</Text>
              <Text style={styles.headerSubtitle}>Track money you've lent to others</Text>
            </View>
          </View>

          {/* Add (+) Button */}
          <TouchableOpacity
            style={styles.headerSquareBtn}
            onPress={() => navigation.navigate('AddEditPayment')}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Add loan"
          >
            <Ionicons name="add" size={24} color="#60A5FA" />
          </TouchableOpacity>
        </View>

        {/* ============================================================ */}
        {/* CARD 1: Money Lent Overview (3 Columns)                      */}
        {/* ============================================================ */}
        <View style={styles.overviewCard}>
          <Text style={styles.overviewCardTitle}>Money Lent Overview</Text>

          <View style={styles.overviewColumnsRow}>
            {/* Column 1: Total Lent */}
            <View style={styles.overviewCol}>
              <View style={[styles.colIconBadge, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="arrow-up" size={14} color="#38BDF8" />
              </View>
              <Text style={[styles.overviewAmount, { color: '#38BDF8' }]}>₹42,000</Text>
              <Text style={styles.overviewLabel}>Total Lent</Text>
            </View>

            <View style={styles.colVerticalDivider} />

            {/* Column 2: Received */}
            <View style={styles.overviewCol}>
              <View style={[styles.colIconBadge, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                <Ionicons name="arrow-down" size={14} color="#34D399" />
              </View>
              <Text style={[styles.overviewAmount, { color: '#34D399' }]}>₹18,000</Text>
              <Text style={styles.overviewLabel}>Received</Text>
            </View>

            <View style={styles.colVerticalDivider} />

            {/* Column 3: Outstanding */}
            <View style={styles.overviewCol}>
              <View style={[styles.colIconBadge, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="time-outline" size={14} color="#C084FC" />
              </View>
              <Text style={[styles.overviewAmount, { color: '#C084FC' }]}>₹24,000</Text>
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
              <Text style={styles.outstandingHeroAmount}>₹24,000</Text>
              <Text style={styles.outstandingSubtitle}>4 people owe you</Text>
            </View>

            {/* Neon Person Icon Badge with glowing border */}
            <View style={styles.outstandingPersonBadge}>
              <Svg width={48} height={48} viewBox="0 0 48 48">
                <Defs>
                  <SvgLinearGradient id="badgeGrad" x1="0" y1="0" x2="1" y2="1">
                    <Stop offset="0%" stopColor="#3B82F6" stopOpacity="0.4" />
                    <Stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.8" />
                  </SvgLinearGradient>
                </Defs>
                <Circle cx="24" cy="24" r="22" fill="url(#badgeGrad)" stroke="#3B82F6" strokeWidth="1.5" />
                {/* Person Silhouette */}
                <Circle cx="24" cy="18" r="6" fill="#818CF8" />
                <Path
                  d="M13.5 33.5C13.5 28.5 18 26.5 24 26.5C30 26.5 34.5 28.5 34.5 33.5"
                  stroke="#818CF8"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Small Currency Badge on bottom right */}
                <Circle cx="35" cy="35" r="7" fill="#1E293B" stroke="#60A5FA" strokeWidth="1" />
                <Path
                  d="M33 33.5h3.5M33 34.8h3.5M33.5 32.5v4.5M33.5 36.5l2.2 2"
                  stroke="#38BDF8"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
              </Svg>
            </View>
          </View>

          {/* Segmented Horizontal Progress Bar */}
          <View style={styles.segmentedProgressContainer}>
            <View style={[styles.progressSegment, styles.progressSegmentReceived, { width: '42%' }]} />
            <View style={[styles.progressSegment, styles.progressSegmentOutstanding, { width: '58%' }]} />
          </View>

          {/* Progress Percent Legend */}
          <View style={styles.progressLegendRow}>
            <Text style={styles.legendReceivedText}>₹18,000 Received (42%)</Text>
            <Text style={styles.legendOutstandingText}>₹24,000 Outstanding (58%)</Text>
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
            placeholder="Search people or loans..."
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
        {/* SECTION: PEOPLE WHO OWE YOU                                  */}
        {/* ============================================================ */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeaderTitle}>People Who Owe You</Text>
          <TouchableOpacity
            onPress={() => setSelectedFilter('all')}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.viewAllText}>View all</Text>
          </TouchableOpacity>
        </View>

        {/* Main Continuous Glass Card for Receivables */}
        <View style={styles.peopleListCard}>
          {filteredRecords.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="people-outline" size={36} color="#64748B" />
              <Text style={styles.emptyText}>No matching loans found.</Text>
            </View>
          ) : (
            filteredRecords.map((person, index) => {
              const percent = person.totalAmount > 0 ? (person.receivedAmount / person.totalAmount) * 100 : 0;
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
                    onPress={() => navigation.navigate('MoneyLentDetails', { id: person.id })}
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
                      {/* Name & Amount Row */}
                      <View style={styles.personTopRow}>
                        <Text style={styles.personName} numberOfLines={1}>
                          {person.name}
                        </Text>
                        <Text style={styles.personAmount}>
                          ₹{person.totalAmount.toLocaleString('en-IN')}
                        </Text>
                      </View>

                      {/* Dates & Status Row */}
                      <View style={styles.personSubRow}>
                        <Text style={styles.personDates}>
                          Lent {person.lentDateStr} • Due {person.dueDateStr}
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
                          ₹{person.receivedAmount.toLocaleString('en-IN')} received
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
        {/* CARD: SETTLED THIS MONTH                                     */}
        {/* ============================================================ */}
        <TouchableOpacity
          style={styles.settledCard}
          onPress={() => setSelectedFilter('settled')}
          activeOpacity={0.7}
        >
          {/* Green circular check badge */}
          <View style={styles.settledCheckBadge}>
            <Ionicons name="checkmark" size={16} color="#34D399" />
          </View>

          <View style={styles.settledTextWrapper}>
            <Text style={styles.settledTitle}>Settled This Month</Text>
            <Text style={styles.settledSubtitle}>2 loans settled</Text>
          </View>

          <Text style={styles.settledAmount}>₹7,500</Text>

          <Ionicons name="chevron-forward" size={18} color="#64748B" style={styles.settledChevron} />
        </TouchableOpacity>

        {/* ============================================================ */}
        {/* SECTION: QUICK ACTIONS                                       */}
        {/* ============================================================ */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.quickActionsTitle}>Quick Actions</Text>

          <View style={styles.quickActionsGrid}>
            {/* Action 1: Add Money Lent */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('AddEditPayment')}
              activeOpacity={0.7}
            >
              <View style={styles.quickActionIconBox}>
                <Ionicons name="person-add-outline" size={22} color="#38BDF8" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={2}>
                + Add Money Lent
              </Text>
            </TouchableOpacity>

            {/* Action 2: Record Payment */}
            <TouchableOpacity
              style={styles.quickActionCard}
              onPress={() => navigation.navigate('AddEditPayment')}
              activeOpacity={0.7}
            >
              <View style={styles.quickActionIconBox}>
                <Ionicons name="wallet-outline" size={22} color="#34D399" />
              </View>
              <Text style={styles.quickActionLabel} numberOfLines={2}>
                Record Payment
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
  moneyLentIconBadge: {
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
    color: '#818CF8',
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
    shadowColor: '#3B82F6',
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
  progressSegmentReceived: {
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
  legendReceivedText: {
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

  /* Settled This Month Card */
  settledCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 18,
  },
  settledCheckBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(52, 211, 153, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(52, 211, 153, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settledTextWrapper: {
    flex: 1,
  },
  settledTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  settledSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 1,
  },
  settledAmount: {
    fontSize: 16.5,
    fontWeight: '700',
    color: '#34D399',
    marginRight: 8,
  },
  settledChevron: {
    marginLeft: 2,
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
