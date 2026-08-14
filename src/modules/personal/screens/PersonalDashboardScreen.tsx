import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useHealthDashboard } from '../api/hooks';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export function PersonalDashboardScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const { data: dashboard, isLoading, error } = useHealthDashboard();

  if (isLoading) return <View style={styles.center}><ActivityIndicator size="large" /></View>;
  if (error || !dashboard) return <View style={styles.center}><Text>Error loading dashboard</Text></View>;

  const Card = ({ title, value, icon, onPress }: any) => (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
      onPress={onPress}
    >
      <View style={styles.cardHeader}>
        <MaterialIcons name={icon} size={24} color={theme.colors.primary} />
        <Text style={[styles.cardTitle, { color: theme.colors.text + '80' }]}>{title}</Text>
      </View>
      <Text style={[styles.cardValue, { color: theme.colors.text }]}>{value}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.header, { color: theme.colors.text }]}>Personal Dashboard</Text>
      
      <View style={styles.grid}>
        <Card 
          title="Family Members" 
          value={dashboard.familyCount} 
          icon="family-restroom" 
          onPress={() => navigation.navigate('FamilyList')} 
        />
        <Card 
          title="BMI" 
          value={dashboard.bmi || 'N/A'} 
          icon="fitness-center" 
          onPress={() => navigation.navigate('MedicalDashboard')} 
        />
        <Card 
          title="Alerts" 
          value={dashboard.medicalAlerts.length} 
          icon="warning" 
          onPress={() => {}} 
        />
        <Card 
          title="Medicine Today" 
          value={dashboard.medicineToday.length} 
          icon="medication" 
          onPress={() => {}} 
        />
      </View>

      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Upcoming Appointments</Text>
      {dashboard.upcomingAppointments.length === 0 ? (
        <Text style={{ color: theme.colors.text + '80' }}>No upcoming appointments</Text>
      ) : (
        dashboard.upcomingAppointments.map((apt: any, i: number) => (
          <View key={i} style={[styles.listItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <MaterialIcons name="event" size={24} color={theme.colors.primary} style={{ marginRight: 12 }} />
            <Text style={{ color: theme.colors.text }}>{new Date(apt.date).toLocaleDateString()}</Text>
          </View>
        ))
      )}

      {/* Navigation Buttons for other modules */}
      <View style={styles.navGrid}>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('RelationshipDashboard')}>
          <Text style={styles.navBtnText}>Relationships</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('EmergencyContacts')}>
          <Text style={styles.navBtnText}>Emergency</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.colors.primary }]} onPress={() => navigation.navigate('InsuranceDashboard')}>
          <Text style={styles.navBtnText}>Insurance</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  cardTitle: { fontSize: 14, marginLeft: 8 },
  cardValue: { fontSize: 24, fontWeight: 'bold' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginTop: 16, marginBottom: 12 },
  listItem: { padding: 16, borderRadius: 12, borderWidth: 1, flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  navGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 24, paddingBottom: 40 },
  navBtn: { width: '48%', padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 16 },
  navBtnText: { color: '#FFF', fontWeight: 'bold' }
});
