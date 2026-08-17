import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useChallans } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IChallan } from '../types';

export function ChallansScreen({ route }: any) {
  const { vehicleId } = route.params || {};
  const { theme } = useAppTheme();
  const { data: challans, isLoading, isError, refetch, isRefetching } = useChallans(vehicleId);

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Traffic Challans & Fines</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {challans?.length || 0} violation records
        </Text>
      </View>

      <EntityList
        data={challans || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IChallan) => item._id}
        emptyTitle="No Challans / Fines"
        emptySubtitle="Great driving! You have no pending traffic violations or fines."
        renderItem={(item: IChallan) => (
          <EntityCard
            key={item._id}
            title={item.violationType}
            subtitle={`Challan #${item.challanNumber} • $${item.fineAmount} (${item.paymentStatus})`}
            icon="warning-outline"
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
