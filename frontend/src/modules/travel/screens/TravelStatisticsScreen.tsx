import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useTravelDashboard } from '../api/hooks';
import { EntityField } from '@/shared/components/entity';

export function TravelStatisticsScreen() {
  const { theme } = useAppTheme();
  const { data: dashboard, isLoading, isError, refetch, isRefetching } = useTravelDashboard();

  return (
    <RootLayout scrollable onRefresh={refetch} refreshing={isRefetching}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Travel Statistics</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          Lifetime travel metrics and destination breakdown
        </Text>
      </View>

      <View style={[styles.statsGrid, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: theme.colors.primary }]}>{dashboard?.countriesVisited || 0}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Countries Visited</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: theme.colors.primary }]}>{dashboard?.citiesVisited || 0}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Cities Visited</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: theme.colors.primary }]}>{dashboard?.tripsCount || 0}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Total Trips</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: theme.colors.primary }]}>{dashboard?.placesCount || 0}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Saved Places</Text>
        </View>
      </View>

      <View style={[styles.sectionCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Budget & Financial Summary</Text>
        <EntityField label="Estimated Total Budget" value={`$${(dashboard?.estimatedBudget || 0).toLocaleString()}`} readonly />
        <EntityField label="Actual Total Expenses" value={`$${(dashboard?.actualExpense || 0).toLocaleString()}`} readonly />
        <EntityField label="Average Trip Cost" value={`$${(dashboard?.averageTripCost || 0).toLocaleString()}`} readonly />
      </View>

      <View style={[styles.sectionCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Highlights & Milestones</Text>
        <EntityField label="Favorite Country" value={dashboard?.favoriteCountry || 'None recorded yet'} readonly />
        <EntityField label="Favorite City" value={dashboard?.favoriteCity || 'None recorded yet'} readonly />
        <EntityField label="Longest Trip (Days)" value={`${dashboard?.longestTrip || 0} days`} readonly />
        <EntityField label="Shortest Trip (Days)" value={`${dashboard?.shortestTrip || 0} days`} readonly />
        <EntityField label="Bucket List Completion" value={`${dashboard?.bucketCompletion || 0}%`} readonly />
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
  statValue: { fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { fontSize: 12, fontWeight: '500' },
  sectionCard: { padding: 16, borderRadius: 16, borderWidth: 1, gap: 10, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4 }
});
