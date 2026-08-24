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
} from 'react-native-svg';

interface TransactionRecord {
  id: string;
  title: string;
  category: string;
  dateStr: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE';
  icon: any;
  iconColor: string;
  iconBg: string;
}

const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'tx_1',
    title: 'Dinner',
    category: 'Food',
    dateStr: 'Today • Food',
    amount: 850,
    type: 'EXPENSE',
    icon: 'restaurant-outline',
    iconColor: '#F87171',
    iconBg: 'rgba(248, 113, 113, 0.15)',
  },
  {
    id: 'tx_2',
    title: 'Salary',
    category: 'Income',
    dateStr: 'Aug 22 • Income',
    amount: 75000,
    type: 'INCOME',
    icon: 'wallet-outline',
    iconColor: '#34D399',
    iconBg: 'rgba(52, 211, 153, 0.15)',
  },
  {
    id: 'tx_3',
    title: 'Fuel',
    category: 'Transport',
    dateStr: 'Aug 21 • Vehicle',
    amount: 2400,
    type: 'EXPENSE',
    icon: 'car-outline',
    iconColor: '#22D3EE',
    iconBg: 'rgba(34, 211, 238, 0.15)',
  },
  {
    id: 'tx_4',
    title: 'Electricity Bill',
    category: 'Bills',
    dateStr: 'Aug 20 • Bills',
    amount: 1850,
    type: 'EXPENSE',
    icon: 'document-text-outline',
    iconColor: '#A855F7',
    iconBg: 'rgba(168, 85, 247, 0.15)',
  },
  {
    id: 'tx_5',
    title: 'Shopping',
    category: 'Shopping',
    dateStr: 'Aug 19 • Shopping',
    amount: 3200,
    type: 'EXPENSE',
    icon: 'bag-handle-outline',
    iconColor: '#F59E0B',
    iconBg: 'rgba(245, 158, 11, 0.15)',
  },
  {
    id: 'tx_6',
    title: 'Lunch',
    category: 'Food',
    dateStr: 'Aug 18 • Food',
    amount: 620,
    type: 'EXPENSE',
    icon: 'restaurant-outline',
    iconColor: '#F87171',
    iconBg: 'rgba(248, 113, 113, 0.15)',
  },
  {
    id: 'tx_7',
    title: 'Freelance Payment',
    category: 'Income',
    dateStr: 'Aug 17 • Income',
    amount: 12000,
    type: 'INCOME',
    icon: 'wallet-outline',
    iconColor: '#34D399',
    iconBg: 'rgba(52, 211, 153, 0.15)',
  },
  {
    id: 'tx_8',
    title: 'Credit Card Payment',
    category: 'Bills',
    dateStr: 'Aug 16 • Bills',
    amount: 5000,
    type: 'EXPENSE',
    icon: 'card-outline',
    iconColor: '#A855F7',
    iconBg: 'rgba(168, 85, 247, 0.15)',
  },
];

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'income', label: 'Income' },
  { id: 'expenses', label: 'Expenses' },
  { id: 'food', label: 'Food', icon: 'restaurant-outline', iconColor: '#38BDF8' },
  { id: 'bills', label: 'Bills', icon: 'document-text-outline', iconColor: '#A855F7' },
  { id: 'transport', label: 'Transport', icon: 'car-outline', iconColor: '#22D3EE' },
  { id: 'shopping', label: 'Shopping', icon: 'bag-handle-outline', iconColor: '#F59E0B' },
];

export function PaymentListScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filteredTransactions = useMemo(() => {
    return INITIAL_TRANSACTIONS.filter((tx) => {
      // Category / Type filter
      if (selectedFilter === 'income' && tx.type !== 'INCOME') return false;
      if (selectedFilter === 'expenses' && tx.type !== 'EXPENSE') return false;
      if (selectedFilter === 'food' && tx.category !== 'Food') return false;
      if (selectedFilter === 'bills' && tx.category !== 'Bills') return false;
      if (selectedFilter === 'transport' && tx.category !== 'Transport') return false;
      if (selectedFilter === 'shopping' && tx.category !== 'Shopping') return false;

      // Search query filter
      if (searchQuery.trim().length > 0) {
        const query = searchQuery.toLowerCase().trim();
        const matchesTitle = tx.title.toLowerCase().includes(query);
        const matchesCategory = tx.category.toLowerCase().includes(query);
        return matchesTitle || matchesCategory;
      }

      return true;
    });
  }, [selectedFilter, searchQuery]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#020409" translucent={false} />

      {/* Atmospheric Ambient Glow */}
      <View style={styles.ambientGlowContainer} pointerEvents="none">
        <Svg width="100%" height={360}>
          <Defs>
            <SvgLinearGradient id="txAmbientGrad" x1="0.6" y1="0" x2="0.9" y2="0.9">
              <Stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.4" />
              <Stop offset="60%" stopColor="#0B132B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#020409" stopOpacity="0" />
            </SvgLinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={360} fill="url(#txAmbientGrad)" />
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
        {/* Header: Wallet Icon + Finance Title + Add (+) Button */}
        <View style={styles.header}>
          <View style={styles.headerLeftRow}>
            <View style={styles.walletIconBox}>
              <Ionicons name="wallet-outline" size={24} color="#38BDF8" />
            </View>
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>Finance</Text>
              <Text style={styles.headerSubtitle}>All your transactions</Text>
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

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={18} color="#64748B" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search transactions..."
            placeholderTextColor="#64748B"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Ionicons name="close-circle" size={18} color="#64748B" />
            </TouchableOpacity>
          )}
        </View>

        {/* Category Filter Row (Horizontally Scrollable) */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContainer}
        >
          {CATEGORY_FILTERS.map((f) => {
            const isSelected = selectedFilter === f.id;
            return (
              <TouchableOpacity
                key={f.id}
                style={[
                  styles.filterChip,
                  isSelected && styles.filterChipSelected,
                ]}
                onPress={() => setSelectedFilter(f.id)}
                activeOpacity={0.7}
              >
                {f.icon && (
                  <Ionicons
                    name={f.icon as any}
                    size={14}
                    color={f.iconColor || '#A7ADBD'}
                    style={{ marginRight: 6 }}
                  />
                )}
                <Text style={[styles.filterChipText, isSelected && styles.filterChipTextSelected]}>
                  {f.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Month Selector Row */}
        <View style={styles.monthRow}>
          <TouchableOpacity style={styles.monthButton} activeOpacity={0.7}>
            <Ionicons name="calendar-outline" size={16} color="#A7ADBD" />
            <Text style={styles.monthButtonText}>August 2026</Text>
            <Ionicons name="chevron-down" size={14} color="#A7ADBD" />
          </TouchableOpacity>

          <View style={styles.thisMonthPill}>
            <Text style={styles.thisMonthText}>This month</Text>
          </View>
        </View>

        {/* August Summary Card (3 Columns) */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>August Summary</Text>

          <View style={styles.summaryRow}>
            {/* Income */}
            <View style={styles.summaryCol}>
              <Text style={[styles.summaryColLabel, { color: '#34D399' }]}>Income</Text>
              <Text style={styles.summaryColAmount}>₹78,500</Text>
              <View style={[styles.summaryIconBox, { backgroundColor: 'rgba(52, 211, 153, 0.15)' }]}>
                <Ionicons name="arrow-down" size={12} color="#34D399" />
              </View>
            </View>

            <View style={styles.summaryDivider} />

            {/* Expenses */}
            <View style={styles.summaryCol}>
              <Text style={[styles.summaryColLabel, { color: '#A855F7' }]}>Expenses</Text>
              <Text style={styles.summaryColAmount}>₹46,280</Text>
              <View style={[styles.summaryIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
                <Ionicons name="arrow-up" size={12} color="#A855F7" />
              </View>
            </View>

            <View style={styles.summaryDivider} />

            {/* Balance */}
            <View style={styles.summaryCol}>
              <Text style={[styles.summaryColLabel, { color: '#38BDF8' }]}>Balance</Text>
              <Text style={styles.summaryColAmount}>₹32,220</Text>
              <View style={[styles.summaryIconBox, { backgroundColor: 'rgba(56, 189, 248, 0.15)' }]}>
                <Ionicons name="reorder-two-outline" size={14} color="#38BDF8" />
              </View>
            </View>
          </View>
        </View>

        {/* Transactions Section Header */}
        <View style={styles.transactionsHeaderRow}>
          <View>
            <Text style={styles.sectionHeaderTitle}>Transactions</Text>
            <Text style={styles.sectionHeaderCount}>
              {filteredTransactions.length} transactions
            </Text>
          </View>

          <TouchableOpacity style={styles.filterButton} activeOpacity={0.7}>
            <Ionicons name="options-outline" size={14} color="#60A5FA" />
            <Text style={styles.filterButtonText}>Filter</Text>
          </TouchableOpacity>
        </View>

        {/* Transactions Continuous List Card */}
        <View style={styles.transactionsListCard}>
          {filteredTransactions.map((tx, index) => (
            <React.Fragment key={tx.id}>
              {index > 0 && <View style={styles.txDivider} />}
              <TouchableOpacity
                style={styles.transactionRow}
                onPress={() => navigation.navigate('PaymentDetails', { id: tx.id })}
                activeOpacity={0.7}
              >
                <View style={[styles.txIconBox, { backgroundColor: tx.iconBg }]}>
                  <Ionicons name={tx.icon} size={18} color={tx.iconColor} />
                </View>

                <View style={styles.txInfoWrapper}>
                  <Text style={styles.txTitle} numberOfLines={1}>
                    {tx.title}
                  </Text>
                  <Text style={styles.txSubtitle} numberOfLines={1}>
                    {tx.dateStr}
                  </Text>
                </View>

                <Text style={tx.type === 'INCOME' ? styles.txIncomeAmount : styles.txExpenseAmount}>
                  {tx.type === 'INCOME' ? `+ ₹${tx.amount.toLocaleString()}` : `− ₹${tx.amount.toLocaleString()}`}
                </Text>

                <Ionicons name="chevron-forward" size={16} color="#64748B" style={styles.txChevron} />
              </TouchableOpacity>
            </React.Fragment>
          ))}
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
  searchContainer: {
    height: 50,
    borderRadius: 16,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#F5F7FF',
    fontSize: 14,
  },
  filterScrollContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  filterChipSelected: {
    backgroundColor: 'rgba(37, 99, 235, 0.15)',
    borderColor: '#3B82F6',
  },
  filterChipText: {
    fontSize: 13,
    color: '#A7ADBD',
    fontWeight: '500',
  },
  filterChipTextSelected: {
    color: '#60A5FA',
    fontWeight: '600',
  },
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  monthButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 6,
  },
  monthButtonText: {
    fontSize: 13,
    color: '#F5F7FF',
    fontWeight: '500',
  },
  thisMonthPill: {
    backgroundColor: 'rgba(37, 99, 235, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.25)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginLeft: 8,
  },
  thisMonthText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#3B82F6',
  },
  summaryCard: {
    borderRadius: 20,
    backgroundColor: 'rgba(10, 16, 26, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    padding: 14,
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F5F7FF',
    marginBottom: 10,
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
  summaryColLabel: {
    fontSize: 11.5,
    fontWeight: '500',
  },
  summaryColAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginVertical: 4,
  },
  summaryIconBox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    height: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  transactionsHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionHeaderTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  sectionHeaderCount: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 1,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 6,
  },
  filterButtonText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#60A5FA',
  },
  transactionsListCard: {
    borderRadius: 20,
    backgroundColor: 'rgba(10, 16, 26, 0.80)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.10)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 10,
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  txIconBox: {
    width: 40,
    height: 40,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  txInfoWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  txTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#F5F7FF',
  },
  txSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  txExpenseAmount: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#F87171',
  },
  txIncomeAmount: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#34D399',
  },
  txChevron: {
    marginLeft: 6,
  },
  txDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
});
