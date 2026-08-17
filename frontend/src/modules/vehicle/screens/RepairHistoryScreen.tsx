import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useRepairRecords } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IRepairRecord } from '../types';

export function RepairHistoryScreen({ route }: any) {
  const { vehicleId } = route.params || {};
  const { theme } = useAppTheme();
  const { data: repairRecords, isLoading, isError, refetch, isRefetching } = useRepairRecords(vehicleId);

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Repair History</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {repairRecords?.length || 0} unscheduled repairs
        </Text>
      </View>

      <EntityList
        data={repairRecords || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IRepairRecord) => item._id}
        emptyTitle="No Repair Records"
        emptySubtitle="Log accidental repairs, part replacements, and bodywork."
        renderItem={(item: IRepairRecord) => (
          <EntityCard
            key={item._id}
            title={item.issueDescription}
            subtitle={item.resolutionDescription || `Repaired on ${new Date(item.repairDate).toLocaleDateString()} • $${item.repairCost}`}
            icon="build-outline"
          />
        )}
      />
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 16, paddingHorizontal: 4 },
  title: { fontSize: 24, fontWeight: 'bold' },
  subtitle: { fontSize: 14, marginTop: 4 }
});
