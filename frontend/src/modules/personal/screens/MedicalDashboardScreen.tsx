import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useHealthDashboard, useMedicalRecords } from '../api/hooks';
import { EntityCard } from '@/shared/components/entity';
import { IMedicalRecord } from '../types';
import { useNavigation } from '@react-navigation/native';

export function MedicalDashboardScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: dashboard, isLoading, isError, refetch, isRefetching } = useHealthDashboard();
  const { data: records } = useMedicalRecords();

  return (
    <RootLayout scrollable onRefresh={refetch} refreshing={isRefetching}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Medical & Health Hub</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          Family wellness, active prescriptions, and records
        </Text>
      </View>

      <View style={[styles.statsGrid, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: theme.colors.primary }]}>{dashboard?.familyCount || 0}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Family Members</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: theme.colors.primary }]}>{records?.length || 0}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Medical Records</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: theme.colors.primary }]}>{dashboard?.medicineToday?.length || 0}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Active Medicines</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statValue, { color: theme.colors.primary }]}>{dashboard?.vaccinationsDue?.length || 0}</Text>
          <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Vaccines Due</Text>
        </View>
      </View>

      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Medical Records</Text>
      {(records || []).map((record: IMedicalRecord) => (
        <EntityCard
          key={record._id}
          title={record.notes || 'Medical Record'}
          subtitle={`Height: ${record.height || 'N/A'} cm • Weight: ${record.weight || 'N/A'} kg • ${record.allergies?.length || 0} allergies`}
          icon="medkit-outline"
          onPress={() => navigation.navigate('MedicalRecordDetails', { id: record._id })}
        />
      ))}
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
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, marginTop: 8 }
});
