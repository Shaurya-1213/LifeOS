import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useSyncStatus } from '../../../modules/sync/api/hooks';
import { useSyncStore } from '../../../modules/sync/state/SyncStore';
import { SyncStatusManager } from '../../../modules/sync/state/SyncStatusManager';
import { useNavigation } from '@react-navigation/native';

export function SyncStatusCard() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: statusData } = useSyncStatus();
  const isOnline = useSyncStore((s) => s.isOnline);
  const isSyncing = useSyncStore((s) => s.isSyncing);
  const pendingCount = useSyncStore((s) => s.pendingCount);
  const unresolvedConflicts = useSyncStore((s) => s.unresolvedConflictCount);
  const lastSyncAt = useSyncStore((s) => s.lastSyncAt);

  const conflictsCount = statusData?.activeConflicts || unresolvedConflicts || 0;

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.header}>
        <View style={[
          styles.iconContainer, 
          { backgroundColor: !isOnline ? '#FEF3C7' : conflictsCount > 0 ? '#FEE2E2' : '#DCFCE7' }
        ]}>
          <Ionicons
            name={!isOnline ? 'cloud-offline' : conflictsCount > 0 ? 'alert-circle' : 'cloud-done'}
            size={22}
            color={!isOnline ? '#D97706' : conflictsCount > 0 ? '#EF4444' : '#16A34A'}
          />
        </View>
        <View style={{ marginLeft: 12, flex: 1 }}>
          <Text style={{ color: theme.colors.text, fontWeight: 'bold', fontSize: 15 }}>
            {!isOnline ? 'Offline Mode' : conflictsCount > 0 ? 'Sync Conflicts Detected' : isSyncing ? 'Syncing...' : 'Online & Synchronized'}
          </Text>
          <Text style={{ color: theme.colors.text + '90', fontSize: 12, marginTop: 2 }}>
            {pendingCount > 0 
              ? `${pendingCount} mutation(s) waiting in local queue` 
              : conflictsCount > 0 
              ? `${conflictsCount} conflict(s) require resolution`
              : lastSyncAt 
              ? `Last synced: ${new Date(lastSyncAt).toLocaleTimeString()}`
              : 'All domain mutations synced to cloud'}
          </Text>
        </View>
      </View>

      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: theme.colors.primary + '15', borderColor: theme.colors.primary + '30' }]}
          onPress={() => SyncStatusManager.syncNow()}
          disabled={isSyncing || !isOnline}
        >
          {isSyncing ? (
            <ActivityIndicator size="small" color={theme.colors.primary} />
          ) : (
            <Ionicons name="refresh-outline" size={15} color={theme.colors.primary} />
          )}
          <Text style={[styles.actionBtnText, { color: theme.colors.primary }]}>
            {isSyncing ? 'Syncing...' : 'Sync Now'}
          </Text>
        </TouchableOpacity>

        {conflictsCount > 0 && (
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: '#FEE2E2', borderColor: '#FECACA' }]}
            onPress={() => navigation.navigate('Sync', { screen: 'ConflictResolution' })}
          >
            <Ionicons name="warning-outline" size={15} color="#DC2626" />
            <Text style={[styles.actionBtnText, { color: '#DC2626' }]}>Resolve Conflicts</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 16 },
  header: { flexDirection: 'row', alignItems: 'center' },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(150, 150, 150, 0.15)',
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
