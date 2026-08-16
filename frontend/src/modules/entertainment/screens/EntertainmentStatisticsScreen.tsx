import React from 'react';
import { View, Text, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { EntityLoadingState, EntityErrorState, EntityEmptyState } from '@/shared/components/entity';
import { useEntertainmentAnalytics } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';

export function EntertainmentStatisticsScreen() {
  const { data: analytics, isLoading, error, refetch, isRefetching } = useEntertainmentAnalytics();
  const { theme } = useAppTheme();

  if (isLoading) return <EntityLoadingState />;
  if (error) return <EntityErrorState error={error} onRetry={refetch} />;
  if (!analytics) return <EntityEmptyState title="No Statistics" subtitle="Analytics will appear once you have media data." />;

  const categoryStats = [
    { label: 'Movies', value: analytics.movies.toString(), icon: '🎬' },
    { label: 'Series', value: analytics.series.toString(), icon: '📺' },
    { label: 'Anime', value: analytics.anime.toString(), icon: '✨' },
    { label: 'Music', value: analytics.music.toString(), icon: '🎵' },
    { label: 'Books', value: analytics.books.toString(), icon: '📚' },
    { label: 'Games', value: analytics.games.toString(), icon: '🎮' },
  ];

  const overallStats = [
    { label: 'Avg Rating', value: analytics.averagePersonalRating > 0 ? analytics.averagePersonalRating.toFixed(1) : '—' },
    { label: 'Completed', value: analytics.completed.toString() },
    { label: 'Planned', value: analytics.planned.toString() },
    { label: 'Total Hours', value: analytics.totalHours > 0 ? `${analytics.totalHours}h` : '—' },
    { label: 'Favorite Genre', value: analytics.favoriteGenre || '—' },
    { label: 'Top Platform', value: analytics.mostUsedPlatform || '—' },
  ];

  return (
    <RootLayout scrollable={false}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
      >
        <Text style={[styles.header, { color: theme.colors.text }]}>Entertainment Statistics</Text>

        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>By Category</Text>
        <View style={styles.grid}>
          {categoryStats.map((stat, i) => (
            <View key={i} style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
              <Text style={styles.emoji}>{stat.icon}</Text>
              <Text style={[styles.statValue, { color: theme.colors.primary }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: theme.colors.text }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Overall</Text>
        <View style={styles.grid}>
          {overallStats.map((stat, i) => (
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
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, marginTop: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  statCard: { width: '48%', padding: 16, borderRadius: 12, borderWidth: 1, alignItems: 'center', marginBottom: 12 },
  emoji: { fontSize: 24, marginBottom: 4 },
  statValue: { fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { fontSize: 12, opacity: 0.7, textAlign: 'center' },
});
