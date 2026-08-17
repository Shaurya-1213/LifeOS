import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { usePollutionCertificates } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IPollutionCertificate } from '../types';

export function PollutionCertificatesScreen({ route }: any) {
  const { vehicleId } = route.params || {};
  const { theme } = useAppTheme();
  const { data: certificates, isLoading, isError, refetch, isRefetching } = usePollutionCertificates(vehicleId);

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Pollution Certificates (PUC)</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {certificates?.length || 0} emission certificates
        </Text>
      </View>

      <EntityList
        data={certificates || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IPollutionCertificate) => item._id}
        emptyTitle="No Certificates Found"
        emptySubtitle="Keep your vehicle's emission test records and renewal dates updated."
        renderItem={(item: IPollutionCertificate) => (
          <EntityCard
            key={item._id}
            title={`PUC: ${item.certificateNumber}`}
            subtitle={`Valid until ${new Date(item.expiryDate).toLocaleDateString()} • ${item.testingCenter || 'Certified'}`}
            icon="shield-checkmark-outline"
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
