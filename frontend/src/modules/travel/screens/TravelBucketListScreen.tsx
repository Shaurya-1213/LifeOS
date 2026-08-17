import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useBucketPlaces } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IBucketPlace } from '../types';

export function TravelBucketListScreen() {
  const { theme } = useAppTheme();
  const { data: bucketPlaces, isLoading, isError, refetch, isRefetching } = useBucketPlaces();

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Travel Bucket List</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {bucketPlaces?.length || 0} destinations on your wishlist
        </Text>
      </View>

      <EntityList
        data={bucketPlaces || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IBucketPlace) => item._id}
        emptyTitle="Bucket List is Empty"
        emptySubtitle="Dream up your next adventure and add places to your bucket list."
        renderItem={(item: IBucketPlace) => (
          <EntityCard
            key={item._id}
            title={item.place}
            subtitle={item.reason || `Planned for ${item.plannedYear || 'Future'}`}
            icon="bookmark-outline"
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
