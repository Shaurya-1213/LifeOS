import React from 'react';
import { View, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useMedicalRecords } from '../api/hooks';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';

export function MedicalRecordDetailsScreen({ route }: any) {
  const { id } = route.params || {};
  const { theme } = useAppTheme();
  const { data: records, isLoading, isError, refetch } = useMedicalRecords();
  const record = (records || []).find(r => r._id === id);

  return (
    <RootLayout scrollable>
      <EntityDetail isLoading={isLoading} error={isError} onRetry={refetch}>
        {record && (
          <View style={styles.container}>
            <EntityHeader
              title={record.notes || 'Medical Record'}
              subtitle="Health Profile & History"
            />
            <EntityField label="Height (cm)" value={record.height ? `${record.height} cm` : 'N/A'} readonly />
            <EntityField label="Weight (kg)" value={record.weight ? `${record.weight} kg` : 'N/A'} readonly />
            <EntityField label="Allergies" value={record.allergies && record.allergies.length > 0 ? record.allergies.join(', ') : 'None reported'} readonly />
            <EntityField label="Chronic Conditions" value={record.chronicDiseases && record.chronicDiseases.length > 0 ? record.chronicDiseases.join(', ') : 'None'} readonly />
            <EntityField label="Active Medicines" value={record.currentMedicines && record.currentMedicines.length > 0 ? record.currentMedicines.map(m => `${m.name} (${m.dosage}, ${m.frequency})`).join('; ') : 'None'} readonly />
            <EntityField label="Vaccinations" value={record.vaccinations && record.vaccinations.length > 0 ? record.vaccinations.map(v => `${v.name} (${new Date(v.date).toLocaleDateString()})`).join('; ') : 'None'} readonly />
            <EntityField label="Surgeries" value={record.surgeries && record.surgeries.length > 0 ? record.surgeries.map(s => `${s.name} (${new Date(s.date).toLocaleDateString()})`).join('; ') : 'None'} readonly />
            <EntityField label="Next Appointment" value={record.nextAppointment ? new Date(record.nextAppointment).toLocaleDateString() : 'None scheduled'} readonly />
            <EntityField label="Clinical Notes" value={record.notes || 'No additional notes.'} readonly />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12, paddingBottom: 24 }
});
