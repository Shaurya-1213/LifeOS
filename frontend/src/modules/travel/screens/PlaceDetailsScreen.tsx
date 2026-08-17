import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { usePlace } from '../api/hooks';
import { EntityDetail, EntityHeader, EntityField } from '@/shared/components/entity';

export function PlaceDetailsScreen({ route }: any) {
  const { id } = route.params || {};
  const { theme } = useAppTheme();
  const { data: place, isLoading, isError, refetch } = usePlace(id);

  return (
    <RootLayout scrollable>
      <EntityDetail isLoading={isLoading} error={isError} onRetry={refetch}>
        {place && (
          <View style={styles.container}>
            <EntityHeader
              title={place.name}
              subtitle={place.type}
            />
            <EntityField label="Place Type" value={place.type} readonly />
            <EntityField label="City / State" value={[place.city, place.state].filter(Boolean).join(', ') || 'N/A'} readonly />
            <EntityField label="Country" value={place.country || 'N/A'} readonly />
            <EntityField label="Address" value={place.address || 'N/A'} readonly />
            <EntityField label="Rating" value={place.rating ? `★ ${place.rating}/5` : 'Unrated'} readonly />
            <EntityField label="Entry Fee" value={place.entryFee ? `$${place.entryFee}` : 'Free / Not specified'} readonly />
            <EntityField label="Opening Hours" value={place.openingHours || 'N/A'} readonly />
            <EntityField label="Contact / Phone" value={place.phone || place.contact || 'N/A'} readonly />
            <EntityField label="Website" value={place.website || 'N/A'} readonly />
            <EntityField label="Notes" value={place.notes || 'No notes available.'} readonly />
          </View>
        )}
      </EntityDetail>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12, paddingBottom: 24 }
});
