import React from 'react';
import { View, Text, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { EntityLoadingState, EntityErrorState, EntityEmptyState } from '@/shared/components/entity';
import { useDocumentAnalytics } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';

export function DocumentAnalyticsScreen() {
  const { data: analytics, isLoading, error, refetch, isRefetching } = useDocumentAnalytics();
  const { theme } = useAppTheme();

  if (isLoading) return <EntityLoadingState />;
  if (error) return <EntityErrorState error={error} onRetry={refetch} />;
  if (!analytics) return <EntityEmptyState title="No Analytics Available" subtitle="Analytics will be generated as documents are added." />;

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const statCards = [
    { label: 'Total Documents', value: analytics.totalDocuments.toString() },
    { label: 'Total Storage', value: formatBytes(analytics.storage || 0) },
    { label: 'OCR Processed', value: analytics.ocrCompleted.toString() },
    { label: 'Document Versions', value: analytics.versions.toString() },
    { label: 'Avg File Size', value: formatBytes(analytics.averageFileSize || 0) },
    { label: 'Expiring Soon', value: analytics.expiring.toString() },
  ];

  return (
    <RootLayout scrollable={false}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
      >
        <Text style={[styles.header, { color: theme.colors.text }]}>Document Analytics</Text>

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
