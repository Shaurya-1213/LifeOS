import React from 'react';
import { View, Alert, Text, StyleSheet } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useCompany, useDeleteCompany } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';

import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

export function CompanyDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const { data: company, isLoading, error, refetch } = useCompany(id);
  const deleteMutation = useDeleteCompany();
  const showToast = useToastStore((s) => s.showToast);

  const handleDelete = () => {
    Alert.alert('Delete Company', 'Are you sure you want to delete this company?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteMutation.mutateAsync(id);
            showToast('Company deleted successfully', 'success');
            navigation.goBack();
          } catch (e: any) {
            const msg = e?.response?.data?.message || 'Failed to delete company';
            showToast(msg, 'error');
          }
        },
      },
    ]);
  };

  return (
    <RootLayout scrollable={false}>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {company && (
          <View>
            <EntityHeader
              title={company.name}
              subtitle={[company.industry, company.status].filter(Boolean).join(' · ')}
              onEdit={() => navigation.navigate('AddEditCompany', { id: company._id })}
              onDelete={handleDelete}
              isDeleting={deleteMutation.isPending}
            />

            <EntityField label="Legal Name" value={company.legalName || ''} readonly />
            <EntityField label="Industry" value={company.industry || ''} readonly />
            <EntityField label="Status" value={company.status} readonly />
            <EntityField label="Website" value={company.website || ''} readonly />
            <EntityField label="Email" value={company.email || ''} readonly />
            <EntityField label="Phone" value={company.phone || ''} readonly />
            <EntityField label="Address" value={company.address || ''} readonly />
            <EntityField
              label="Founded Date"
              value={company.foundedDate ? new Date(company.foundedDate).toLocaleDateString() : ''}
              readonly
            />
            <EntityField label="Favorite" value={company.favorite ? 'Yes' : 'No'} readonly />
            <EntityField label="Description" value={company.description || ''} readonly />
            <EntityField label="Notes" value={company.notes || ''} readonly />

            {company.aiMetadata && company.aiMetadata.summary && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>AI Business Intelligence</Text>
                <EntityField label="Summary" value={company.aiMetadata.summary} readonly />
                {company.aiMetadata.marketPotential && (
                  <EntityField label="Market Potential" value={company.aiMetadata.marketPotential} readonly />
                )}
                {company.aiMetadata.riskLevel && (
                  <EntityField label="Risk Level" value={company.aiMetadata.riskLevel} readonly />
                )}
              </View>
            )}
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
});
