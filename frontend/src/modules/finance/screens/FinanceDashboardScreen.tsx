import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useFinanceAnalytics } from '../hooks/useFinance';
import { FinanceSummaryCard } from '../components/FinanceSummaryCard';
import { useAppTheme } from '../../../theme/ThemeProvider';

export const FinanceDashboardScreen = ({ navigation }: any) => {
  const { theme } = useAppTheme(); const colors = theme.colors;
  const { data, isLoading, error } = useFinanceAnalytics();

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.danger }}>Failed to load dashboard data.</Text>
      </View>
    );
  }

  const summary = data?.summary || { totalExpenses: 0 };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.header, { color: colors.text }]}>Finance Dashboard</Text>
      
      <View style={styles.row}>
        <FinanceSummaryCard title="Monthly Expenses" amount={summary.totalExpenses} />
      </View>

      <Text style={[styles.sectionTitle, { color: colors.text }]}>Modules</Text>
      
      <View style={styles.grid}>
        <TouchableOpacity style={[styles.gridItem, { backgroundColor: colors.card }]} onPress={() => navigation.navigate('PaymentList')}>
          <Text style={[styles.gridText, { color: colors.text }]}>Payments</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.gridItem, { backgroundColor: colors.card }]} onPress={() => navigation.navigate('MoneyLentList')}>
          <Text style={[styles.gridText, { color: colors.text }]}>Money Lent</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.gridItem, { backgroundColor: colors.card }]} onPress={() => navigation.navigate('MoneyBorrowedList')}>
          <Text style={[styles.gridText, { color: colors.text }]}>Money Borrowed</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.gridItem, { backgroundColor: colors.card }]} onPress={() => navigation.navigate('FinanceAnalytics')}>
          <Text style={[styles.gridText, { color: colors.text }]}>Analytics</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: 24, marginBottom: 16 },
  row: { flexDirection: 'row' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  gridItem: {
    width: '48%',
    paddingVertical: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  gridText: { fontSize: 16, fontWeight: '600' }
});
