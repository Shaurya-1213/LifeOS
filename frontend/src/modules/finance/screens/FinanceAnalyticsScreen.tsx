import React from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useFinanceAnalytics } from '../hooks/useFinance';
import { useAppTheme } from '../../../theme/ThemeProvider';
import { BarChart } from '../components/AnalyticsCharts';

export const FinanceAnalyticsScreen = () => {
  const { theme } = useAppTheme(); const colors = theme.colors;
  const { data, isLoading } = useFinanceAnalytics();

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const monthlyData = data?.monthly?.map((m: any) => ({ label: m._id, value: m.total })).slice(0, 6).reverse() || [];
  const categoryData = data?.categories?.map((c: any) => ({ label: c._id, value: c.total })).slice(0, 5) || [];
  const methodData = data?.paymentMethods?.map((p: any) => ({ label: p._id, value: p.total })).slice(0, 4) || [];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={[styles.header, { color: colors.text }]}>Analytics</Text>
      
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>6-Month Trend</Text>
        {monthlyData.length > 0 ? (
          <BarChart data={monthlyData} color={colors.primary} />
        ) : (
          <Text style={{ color: colors.secondary, marginTop: 16 }}>No data available</Text>
        )}
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>Top Categories</Text>
        {categoryData.length > 0 ? (
          <BarChart data={categoryData} color={colors.success} />
        ) : (
          <Text style={{ color: colors.secondary, marginTop: 16 }}>No data available</Text>
        )}
      </View>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>Payment Methods</Text>
        {methodData.length > 0 ? (
          <BarChart data={methodData} color={colors.warning} />
        ) : (
          <Text style={{ color: colors.secondary, marginTop: 16 }}>No data available</Text>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  card: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: { fontSize: 18, fontWeight: '600' }
});
