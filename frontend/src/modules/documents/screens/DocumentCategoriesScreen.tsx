import React from 'react';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { useDocumentCategories } from '../api/hooks';
import { RootLayout } from '@/shared/components/RootLayout';
import { IDocumentCategory } from '../types';

export function DocumentCategoriesScreen() {
  const { data, isLoading, error, refetch, isRefetching } = useDocumentCategories();

  return (
    <RootLayout scrollable={false}>
      <EntityList
        data={data}
        isLoading={isLoading}
        error={error}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IDocumentCategory) => item._id}
        emptyTitle="No Categories"
        emptySubtitle="Document categories organize your vault automatically."
        renderItem={(item: IDocumentCategory) => (
          <EntityCard
            title={item.name}
            subtitle={item.isSystem ? 'System Category' : 'Custom Category'}
            icon="folder-outline"
          />
        )}
      />
    </RootLayout>
  );
}
