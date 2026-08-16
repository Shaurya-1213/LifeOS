import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useBusinessDashboard } from '../api/hooks';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function BusinessDashboardScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: dashboard, isLoading, error } = useBusinessDashboard();

  if (isLoading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  if (error || !dashboard) return <View style={styles.center}><Text>Error loading dashboard</Text></View>;

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.header, { color: theme.colors.text }]}>HQ Dashboard</Text>

      <View style={styles.statsGrid}>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{dashboard.companies.length}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Companies</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{dashboard.activeProjects.length}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Active Projects</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{dashboard.recentIdeas.length}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>New Ideas</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.statValue, { color: theme.colors.text }]}>{dashboard.upcomingMeetings.length}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Meetings Soon</Text>
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Upcoming Meetings</Text>
      {dashboard.upcomingMeetings.length === 0 && <Text style={{ color: theme.colors.text + '80' }}>No upcoming meetings</Text>}
      {dashboard.upcomingMeetings.map(m => (
        <TouchableOpacity 
          key={m._id} 
          style={[styles.listItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
          onPress={() => navigation.navigate('MeetingDetails', { id: m._id })}
        >
          <MaterialIcons name="event" size={24} color={theme.colors.primary} style={{ marginRight: 12 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>{m.title}</Text>
            <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>{new Date(m.meetingDate).toLocaleDateString()}</Text>
          </View>
        </TouchableOpacity>
      ))}

      <View style={styles.navGrid}>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('CompanyList')}>
          <Text style={styles.navBtnText}>Companies</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('ProjectList')}>
          <Text style={styles.navBtnText}>Projects</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('IdeaList')}>
          <Text style={styles.navBtnText}>Ideas Lab</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('ClientList')}>
          <Text style={styles.navBtnText}>Clients</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('MeetingCalendar')}>
          <Text style={styles.navBtnText}>Calendar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('BusinessAnalytics')}>
          <Text style={styles.navBtnText}>Analytics</Text>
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
  statValue: { fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { fontSize: 12 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  listItem: { padding: 16, borderRadius: 12, borderWidth: 1, flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  navGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 12, paddingBottom: 40 },
  navBtn: { width: '48%', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 16 },
  navBtnText: { color: '#FFF', fontWeight: 'bold' }
});
