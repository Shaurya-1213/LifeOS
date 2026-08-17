import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useSyncStore } from '../../../modules/sync/state/SyncStore';
import { SyncStatusManager } from '../../../modules/sync/state/SyncStatusManager';
import { Ionicons } from '@expo/vector-icons';

export function OfflineBanner() {
  const { theme } = useAppTheme();
  const isOnline = useSyncStore((s) => s.isOnline);
  const isSyncing = useSyncStore((s) => s.isSyncing);
  const pendingCount = useSyncStore((s) => s.pendingCount);

  if (isOnline && !isSyncing) return null;

  if (isSyncing) {
    return (
      <View style={[styles.banner, { backgroundColor: '#3B82F6' }]}>
        <Ionicons name="sync-outline" size={15} color="#FFFFFF" />
        <Text style={styles.text}>Synchronizing queued changes with LifeOS Cloud...</Text>
      </View>
    );
  }

  return (
    <View style={[styles.banner, { backgroundColor: '#D97706' }]}>
      <Ionicons name="cloud-offline" size={15} color="#FFFFFF" />
      <Text style={styles.text}>
        Offline Mode — {pendingCount > 0 ? `${pendingCount} mutation(s) queued` : 'Browsing local cache'}
      </Text>
      <TouchableOpacity onPress={() => SyncStatusManager.syncNow()} style={styles.retryBtn}>
        <Text style={styles.retryText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    flexShrink: 1,
  },
  retryBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginLeft: 4,
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
});
