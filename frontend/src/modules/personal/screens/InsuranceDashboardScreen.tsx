import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useInsurances } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IInsurance } from '../types';

export function InsuranceDashboardScreen() {
  const { theme } = useAppTheme();
  const { data: insurances, isLoading, isError, refetch, isRefetching } = useInsurances();

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Health & Life Insurance</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {insurances?.length || 0} active policies
        </Text>
      </View>

      <EntityList
        data={insurances || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IInsurance) => item._id}
        emptyTitle="No Insurance Policies"
        emptySubtitle="Track your health, term life, and critical illness policies and renewal deadlines."
        renderItem={(item: IInsurance) => (
          <EntityCard
            key={item._id}
            title={`${item.provider} (${item.type})`}
            subtitle={`Policy #${item.policyNumber} • $${item.coverage.toLocaleString()} • Valid till ${new Date(item.expiryDate).toLocaleDateString()}`}
            icon="shield-outline"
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
