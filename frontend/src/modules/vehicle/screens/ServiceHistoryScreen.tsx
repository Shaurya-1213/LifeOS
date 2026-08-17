import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useServiceRecords } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IServiceRecord } from '../types';

export function ServiceHistoryScreen({ route }: any) {
  const { vehicleId } = route.params || {};
  const { theme } = useAppTheme();
  const { data: serviceRecords, isLoading, isError, refetch, isRefetching } = useServiceRecords(vehicleId);

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Service History</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {serviceRecords?.length || 0} maintenance logs
        </Text>
      </View>

      <EntityList
        data={serviceRecords || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IServiceRecord) => item._id}
        emptyTitle="No Service Records"
        emptySubtitle="Track scheduled routine services, oil changes, and inspections."
        renderItem={(item: IServiceRecord) => (
          <EntityCard
            key={item._id}
            title={`${item.serviceType} Service • $${item.totalCost}`}
            subtitle={item.description || `Serviced on ${new Date(item.serviceDate).toLocaleDateString()} • ${item.odometer.toLocaleString()} km`}
            icon="construct-outline"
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
