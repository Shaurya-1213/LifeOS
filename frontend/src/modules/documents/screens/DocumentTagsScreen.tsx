import React from 'react';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useDocumentTags } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { IDocumentTag } from '../types';

export function DocumentTagsScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useDocumentTags();

  return (
    <RootLayout scrollable={false}>
      <EntityList
        data={data}
        isLoading={isLoading}
        error={error}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IDocumentTag) => item._id}
        emptyTitle="No Tags Found"
        emptySubtitle="Tags allow you to organize documents across multiple categories."
        renderItem={(item: IDocumentTag) => (
          <EntityCard
            title={item.name}
            subtitle={`Tag`}
            icon="pricetag-outline"
          />
        )}
      />
    </RootLayout>
  );
}
