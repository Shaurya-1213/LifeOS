import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useTravelDashboard } from '../api/hooks';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function TravelDashboardScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: dashboard, isLoading, error } = useTravelDashboard();

  if (isLoading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  if (error || !dashboard) return <View style={styles.center}><Text>Error loading travel dashboard</Text></View>;

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.header, { color: theme.colors.text }]}>Travel Hub</Text>

      <View style={styles.statsGrid}>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{dashboard.countriesVisited}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Countries</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{dashboard.citiesVisited}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Cities</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{dashboard.tripsCount}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Total Trips</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{dashboard.travelDays}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Days Travelled</Text>
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Upcoming Trips</Text>
      {dashboard.upcomingTrips.length === 0 && (
        <Text style={{ color: theme.colors.text + '80', marginBottom: 16 }}>No upcoming trips planned.</Text>
      )}
      {dashboard.upcomingTrips.map(trip => (
        <TouchableOpacity 
          key={trip._id} 
          style={[styles.listItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
          onPress={() => navigation.navigate('TripDetails', { id: trip._id })}
        >
          <MaterialIcons name="flight-takeoff" size={24} color={theme.colors.primary} style={{ marginRight: 12 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>{trip.title}</Text>
            <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>
              {trip.startDate ? new Date(trip.startDate).toLocaleDateString() : 'TBD'}
            </Text>
          </View>
        </TouchableOpacity>
      ))}

      <View style={styles.navGrid}>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('TripList')}>
          <Text style={styles.navBtnText}>All Trips</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('BucketList')}>
          <Text style={styles.navBtnText}>Bucket List</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('VisitedPlaces')}>
          <Text style={styles.navBtnText}>Visited Places</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('TravelStatistics')}>
          <Text style={styles.navBtnText}>Statistics</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 24 },
  statCard: { width: '48%', padding: 16, borderRadius: 12, borderWidth: 1, alignItems: 'center', marginBottom: 12 },
  statValue: { fontSize: 24, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { fontSize: 12 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  listItem: { padding: 16, borderRadius: 12, borderWidth: 1, flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  navGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 12, paddingBottom: 40 },
  navBtn: { width: '48%', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 16 },
  navBtnText: { color: '#FFF', fontWeight: 'bold' }
});
