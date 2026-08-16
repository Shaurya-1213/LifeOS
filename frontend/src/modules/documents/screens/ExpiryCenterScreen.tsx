import React from 'react';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useDocuments } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { useNavigation } from '@react-navigation/native';
import { IDocument } from '../types';

export function ExpiryCenterScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useDocuments();
  const navigation = useNavigation<any>();

  // Filter documents with expiryDate or show upcoming expirations
  const expiringDocs = (data || []).filter((doc: IDocument) => !!doc.expiryDate || !!doc.issueDate);

  return (
    <RootLayout scrollable={false}>
      <EntityList
        data={expiringDocs}
        isLoading={isLoading}
        error={error}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IDocument) => item._id}
        emptyTitle="No Expiries Tracked"
        emptySubtitle="Documents with expiry dates will show tracking notifications here."
        emptyActionLabel="Upload Document"
        onEmptyAction={() => navigation.navigate('UploadDocument')}
        renderItem={(item: IDocument) => (
          <EntityCard
            title={item.title}
            subtitle={[
              item.documentType,
              item.expiryDate ? `Expires: ${new Date(item.expiryDate).toLocaleDateString()}` : 'Valid',
            ].filter(Boolean).join(' · ')}
            icon="alarm-outline"
            onPress={() => navigation.navigate('DocumentDetails', { id: item._id })}
          />
        )}
      />
    </RootLayout>
  );
}
