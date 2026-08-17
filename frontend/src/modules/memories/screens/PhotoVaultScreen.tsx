import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useMemories } from '../api/hooks';
import { EntityList, EntityCard } from '@/shared/components/entity';
import { IMemory } from '../types';
import { useNavigation } from '@react-navigation/native';

export function PhotoVaultScreen() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: memories, isLoading, isError, refetch, isRefetching } = useMemories();

  return (
    <RootLayout>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Photo & Memory Vault</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
          {memories?.length || 0} secure moments
        </Text>
      </View>

      <EntityList
        data={memories || []}
        isLoading={isLoading}
        error={isError}
        onRefresh={refetch}
        isRefreshing={isRefetching}
        keyExtractor={(item: IMemory) => item._id}
        emptyTitle="No Photos in Vault"
        emptySubtitle="Capture and secure your most memorable photos and moments."
        renderItem={(item: IMemory) => (
          <EntityCard
            key={item._id}
            title={item.title}
            subtitle={item.description || (item.location?.name ? `Location: ${item.location.name}` : `Date: ${new Date(item.date).toLocaleDateString()}`)}
            icon="lock-closed-outline"
            onPress={() => navigation.navigate('MemoryDetails', { id: item._id })}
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
