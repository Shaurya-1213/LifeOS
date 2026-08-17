import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useFuelLogs } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IFuelLog } from '../types';

export function FuelHistoryScreen({ route }: any) {
  const { vehicleId } = route.params || {};
  const { theme } = useAppTheme();
  const { data: fuelLogs, isLoading, isError, refetch, isRefetching } = useFuelLogs(vehicleId);

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Fuel History</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {fuelLogs?.length || 0} fill-up records
        </Text>
      </View>

      <EntityList
        data={fuelLogs || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IFuelLog) => item._id}
        emptyTitle="No Fuel Logs"
        emptySubtitle="Log your fuel fill-ups to monitor consumption and mileage efficiency."
        renderItem={(item: IFuelLog) => (
          <EntityCard
            key={item._id}
            title={`${item.quantity}L ${item.fuelType} • $${item.totalCost}`}
            subtitle={`Filled on ${new Date(item.date).toLocaleDateString()} • ${item.odometer.toLocaleString()} km`}
            icon="speedometer-outline"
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
