import React from 'react';
import { View, Alert, Text, StyleSheet } from 'react-native';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';
import { useDocument, useDeleteDocument } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { EntityContextPanel } from '@/shared/components/context/EntityContextPanel';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useAppTheme } from '@/theme/ThemeProvider';

import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

export function DocumentDetailsScreen() {
  const route = useRoute<any>();
  const id = route.params?.id;
  const navigation = useNavigation<any>();
  const { theme } = useAppTheme();
  const { data: doc, isLoading, error, refetch } = useDocument(id);
  const deleteMutation = useDeleteDocument();
  const showToast = useToastStore((s) => s.showToast);

  const handleDelete = () => {
    Alert.alert('Delete Document', 'Are you sure you want to delete this document?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteMutation.mutateAsync(id);
            showToast('Document deleted successfully', 'success');
            navigation.goBack();
          } catch (e: any) {
            const msg = e?.response?.data?.message || 'Failed to delete document';
            showToast(msg, 'error');
          }
        },
      },
    ]);
  };

  return (
    <RootLayout scrollable={false}>
      <EntityDetail isLoading={isLoading} error={error} onRetry={refetch}>
        {doc && (
          <View>
            <EntityHeader
              title={doc.title}
              subtitle={[doc.documentType, doc.securityLevel].filter(Boolean).join(' · ')}
              onEdit={() => navigation.navigate('UploadDocument', { id: doc._id })}
              onDelete={handleDelete}
              isDeleting={deleteMutation.isPending}
            />

            <EntityField label="Document Type" value={doc.documentType} readonly />
            <EntityField label="Document Number" value={doc.documentNumber || ''} readonly />
            <EntityField label="Issuing Authority" value={doc.issuingAuthority || ''} readonly />
            <EntityField label="Security Level" value={doc.securityLevel} readonly />
            <EntityField label="Owner Type" value={doc.ownerType} readonly />
            <EntityField label="Favorite" value={doc.favorite ? 'Yes' : 'No'} readonly />

            {doc.issueDate && (
              <EntityField label="Issue Date" value={new Date(doc.issueDate).toLocaleDateString()} readonly />
            )}
            {doc.expiryDate && (
              <EntityField label="Expiry Date" value={new Date(doc.expiryDate).toLocaleDateString()} readonly />
            )}

            {doc.tags && doc.tags.length > 0 && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Tags</Text>
                <View style={styles.tagsRow}>
                  {doc.tags.map((tag, i) => (
                    <View key={i} style={[styles.tag, { backgroundColor: theme.colors.primary + '20' }]}>
                      <Text style={{ color: theme.colors.primary, fontSize: 12 }}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            <EntityField label="Notes" value={doc.notes || ''} readonly />

            {doc.aiMetadata && (doc.aiMetadata.summary || doc.aiMetadata.ocrMetadata) && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>AI & OCR Insights</Text>
                {doc.aiMetadata.summary && (
                  <EntityField label="AI Summary" value={doc.aiMetadata.summary} readonly />
                )}
                {doc.aiMetadata.ocrMetadata?.rawText && (
                  <EntityField label="Extracted OCR Text" value={doc.aiMetadata.ocrMetadata.rawText} readonly />
                )}
                {doc.aiMetadata.categorySuggestion && (
                  <EntityField label="Category Suggestion" value={doc.aiMetadata.categorySuggestion} readonly />
                )}
              </View>
            )}

            <EntityContextPanel entityId={doc._id} entityType="Document" />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  tag: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, marginRight: 8, marginBottom: 8 },
});
