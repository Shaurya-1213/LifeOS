import React from 'react';
import { View, Text, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { EntityLoadingState, EntityErrorState, EntityEmptyState, EntityCard } from '@/shared/components/entity';
import { useFoodAnalytics } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useNavigation } from '@react-navigation/native';

export function FoodStatisticsScreen() {
  const { data: analytics, isLoading, error, refetch, isRefetching } = useFoodAnalytics();
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();

  if (isLoading) return <EntityLoadingState />;
  if (error) return <EntityErrorState error={error} onRetry={refetch} />;
  if (!analytics) return <EntityEmptyState title="No Statistics" subtitle="Analytics will appear once you have food data." />;

  const stats = [
    { label: 'Total Visits', value: analytics.visits.toString(), icon: 'restaurant-outline' },
    { label: 'Average Rating', value: analytics.averageRating > 0 ? analytics.averageRating.toFixed(1) : '—', icon: 'star-outline' },
    { label: 'Favorite Cuisine', value: analytics.favoriteCuisine || '—', icon: 'earth-outline' },
    { label: 'Favorite Place', value: analytics.favoritePlace || '—', icon: 'location-outline' },
    { label: 'Favorite Category', value: analytics.favoriteCategory || '—', icon: 'pricetag-outline' },
    { label: 'Average Spend', value: analytics.averageSpend > 0 ? `₹${analytics.averageSpend}` : '—', icon: 'wallet-outline' },
    { label: 'Favorite Price Range', value: analytics.favoritePriceRange || '—', icon: 'cash-outline' },
  ];

  return (
    <RootLayout scrollable={false}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} />}
      >
        <Text style={[styles.header, { color: theme.colors.text }]}>Food Statistics</Text>

        <View style={styles.grid}>
          {stats.map((stat, i) => (
            <View key={i} style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
              <Text style={[styles.statValue, { color: theme.colors.primary }]}>{stat.value}</Text>
              <Text style={[styles.statLabel, { color: theme.colors.text }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {analytics.topRatedFoods && analytics.topRatedFoods.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Top Rated Foods</Text>
            {analytics.topRatedFoods.map((food: any, i: number) => (
              <EntityCard
                key={food._id || i}
                title={food.name}
                subtitle={food.review?.rating ? `★${food.review.rating}/10` : ''}
                icon="trophy-outline"
                onPress={() => food._id ? navigation.navigate('FoodDetails', { id: food._id }) : undefined}
              />
            ))}
          </View>
        )}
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
  section: { marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
});
