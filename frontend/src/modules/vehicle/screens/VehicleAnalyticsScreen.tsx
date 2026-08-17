import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useVehicleAnalytics } from '../api/hooks';
import { EntityField } from '@/shared/components/entity';

export function VehicleAnalyticsScreen() {
  const { theme } = useAppTheme();
  const { data: analytics, isLoading, isError, refetch, isRefetching } = useVehicleAnalytics();

  return (
    <RootLayout scrollable onRefresh={refetch} refreshing={isRefetching}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Vehicle Analytics</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          Comprehensive ownership cost & fuel efficiency breakdown
        </Text>
      </View>

      <View style={[styles.statsGrid, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: theme.colors.primary }]}>
            ${(analytics?.totalOwnershipCost || 0).toLocaleString()}
          </Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Total Ownership Cost</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: theme.colors.primary }]}>
            ${(analytics?.costPerKM || 0).toFixed(2)}
          </Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Cost per KM</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: theme.colors.primary }]}>
            {analytics?.averageMileage || 0} km/L
          </Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Avg Fuel Mileage</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: theme.colors.primary }]}>
            ${(analytics?.costPerDay || 0).toFixed(2)}
          </Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Cost per Day</Text>
        </View>
      </View>

      <View style={[styles.sectionCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Cost Breakdown</Text>
        <EntityField label="Fuel Expense" value={`$${(analytics?.fuelCost || 0).toLocaleString()}`} readonly />
        <EntityField label="Routine Service Expense" value={`$${(analytics?.serviceCost || 0).toLocaleString()}`} readonly />
        <EntityField label="Unscheduled Repair Expense" value={`$${(analytics?.repairCost || 0).toLocaleString()}`} readonly />
        <EntityField label="Insurance & Compliance Expense" value={`$${(analytics?.insuranceCost || 0).toLocaleString()}`} readonly />
        <EntityField label="Traffic Challans / Fines" value={`$${(analytics?.challanCost || 0).toLocaleString()}`} readonly />
      </View>

      <View style={[styles.sectionCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Efficiency & Periodic Averages</Text>
        <EntityField label="Best Fuel Mileage" value={`${analytics?.bestMileage || 0} km/L`} readonly />
        <EntityField label="Worst Fuel Mileage" value={`${analytics?.worstMileage || 0} km/L`} readonly />
        <EntityField label="Average Monthly Expense" value={`$${(analytics?.monthlyExpense || 0).toLocaleString()}`} readonly />
        <EntityField label="Average Yearly Expense" value={`$${(analytics?.yearlyExpense || 0).toLocaleString()}`} readonly />
      </View>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 16, paddingHorizontal: 4 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 4 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', borderRadius: 16, borderWidth: 1, padding: 16, marginBottom: 16 },
  statBox: { width: '50%', alignItems: 'center', paddingVertical: 12 },
  statValue: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { fontSize: 12, fontWeight: '500' },
  sectionCard: { padding: 16, borderRadius: 16, borderWidth: 1, gap: 10, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 }
});
