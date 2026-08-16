import React from 'react';
import { View, Text, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { EntityLoadingState, EntityErrorState, EntityEmptyState } from '@/shared/components/entity';
import { useBusinessAnalytics } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';

export function BusinessAnalyticsScreen() {
  const { data: analytics, isLoading, error, refetch, isRefetching } = useBusinessAnalytics();
  const { theme } = useAppTheme();

  if (isLoading) return <EntityLoadingState />;
  if (error) return <EntityErrorState error={error} onRetry={refetch} />;
  if (!analytics) return <EntityEmptyState title="No Business Analytics" subtitle="Analytics will appear once companies and projects are added." />;

  const statCards = [
    { label: 'Total Companies', value: analytics.companies.toString() },
    { label: 'Total Projects', value: analytics.projects.toString() },
    { label: 'Active Projects', value: analytics.activeProjects.toString() },
    { label: 'Completed Projects', value: analytics.completedProjects.toString() },
    { label: 'Ideas in Pipeline', value: analytics.ideas.toString() },
    { label: 'Clients', value: analytics.clients.toString() },
    { label: 'Meetings Held', value: analytics.meetings.toString() },
    { label: 'Estimated Budget', value: `$${analytics.estimatedBudget.toLocaleString()}` },
    { label: 'Actual Cost', value: `$${analytics.actualCost.toLocaleString()}` },
  ];

  return (
    <RootLayout scrollable={false}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
      >
        <Text style={[styles.header, { color: theme.colors.text }]}>Business & HQ Analytics</Text>

        <View style={styles.grid}>
          {statCards.map((stat, i) => (
            <View key={i} style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
              <Text style={[styles.statValue, { color: theme.colors.primary }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: theme.colors.text }]}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 40 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  statCard: { width: '48%', padding: 16, borderRadius: 12, borderWidth: 1, alignItems: 'center', marginBottom: 12 },
  statValue: { fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { fontSize: 12, opacity: 0.7, textAlign: 'center' },
});
