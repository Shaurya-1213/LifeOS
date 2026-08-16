import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useSyncStatus } from '../../../modules/sync/api/hooks';
import { useSyncStore } from '../../../modules/sync/state/SyncStore';

export function SyncStatusCard() {
  const { theme } = useAppTheme();
  const { data: statusData, isLoading } = useSyncStatus();
  const isOnline = useSyncStore(s => s.isOnline);

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.header}>
        <Ionicons name={isOnline ? 'cloud-done-outline' : 'cloud-offline-outline'} size={24} color={isOnline ? 'green' : 'gray'} />
        <View style={{ marginLeft: 12, flex: 1 }}>
          <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>
            {isOnline ? 'Online & Synced' : 'Offline Mode Active'}
          </Text>
          <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>
            {statusData?.activeConflicts > 0 ? `${statusData.activeConflicts} active conflicts` : 'All changes saved locally'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  header: { flexDirection: 'row', alignItems: 'center' }
});
