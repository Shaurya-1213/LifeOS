import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useVehicles } from '../api/hooks';
import { EntityField } from '@/shared/components/entity';

export function VehicleDocumentsScreen({ route }: any) {
  const { theme } = useAppTheme();
  const { data: vehicles, isLoading, isError, refetch, isRefetching } = useVehicles();

  return (
    <RootLayout scrollable onRefresh={refetch} refreshing={isRefetching}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Vehicle Documents & Compliance</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          Registration, insurance, and ownership papers
        </Text>
      </View>

      {(vehicles || []).map(v => (
        <View key={v._id} style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <EntityField label="Vehicle" value={`${v.brand} ${v.model} (${v.name})`} readonly />
          <EntityField label="Registration Number" value={v.registrationNumber} readonly />
          <EntityField label="VIN / Chassis" value={v.VIN || 'Not specified'} readonly />
          <EntityField label="Registration Expiry" value={v.registrationExpiry ? new Date(v.registrationExpiry).toLocaleDateString() : 'N/A'} readonly />
          <EntityField label="Ownership Type" value={v.ownershipType || 'First Owner'} readonly />
          <EntityField label="Purchase Source" value={v.purchaseSource || 'Dealership'} readonly />
        </View>
      ))}
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 16, paddingHorizontal: 4 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 4 },
  card: { padding: 16, borderRadius: 16, borderWidth: 1, gap: 10, marginBottom: 16 }
});
