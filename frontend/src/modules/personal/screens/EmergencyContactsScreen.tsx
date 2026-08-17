import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useEmergencyContacts } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IEmergencyContact } from '../types';

export function EmergencyContactsScreen() {
  const { theme } = useAppTheme();
  const { data: contacts, isLoading, isError, refetch, isRefetching } = useEmergencyContacts();

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Emergency Contacts</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {contacts?.length || 0} critical contacts listed
        </Text>
      </View>

      <EntityList
        data={contacts || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IEmergencyContact) => item._id}
        emptyTitle="No Emergency Contacts"
        emptySubtitle="Add your primary ICE contacts, family doctors, and emergency hotlines."
        renderItem={(item: IEmergencyContact) => (
          <EntityCard
            key={item._id}
            title={item.contactName}
            subtitle={`Phone: ${item.phone} • ${item.relationship} (${item.type})`}
            icon="call-outline"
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
