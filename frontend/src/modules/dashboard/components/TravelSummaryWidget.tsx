import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useTravelDashboard } from '@/modules/travel/api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function TravelSummaryWidget() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: dashboard } = useTravelDashboard();

  if (!dashboard || (dashboard.tripsCount === 0 && dashboard.placesCount === 0)) {
    return null; // Do not render empty widget if no data
  }

  const upcoming = dashboard.upcomingTrips?.[0] || dashboard.currentTrip;

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
      onPress={() => navigation.navigate('TravelStack', { screen: 'TravelDashboard' })}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons name="airplane-outline" size={20} color={theme.colors.primary} />
          <Text style={[styles.title, { color: theme.colors.text }]}>Travel & Adventures</Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={theme.colors.text + '60'} />
      </View>

      <Text style={[styles.summaryText, { color: theme.colors.text + '90' }]}>
        {upcoming ? `Upcoming: ${upcoming.title} (${upcoming.status})` : `${dashboard.countriesVisited} countries visited • ${dashboard.tripsCount} trips`}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  title: { fontSize: 15, fontWeight: '700' },
  summaryText: { fontSize: 13 },
});
