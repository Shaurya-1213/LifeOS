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
      <View style={[styles.banner, { backgroundColor: '#1E3A8A', borderColor: '#3B82F6' }]}>
        <Ionicons name="sync-outline" size={15} color="#93C5FD" />
        <Text style={[styles.text, { color: '#EFF6FF' }]} numberOfLines={1}>
          Synchronizing queued changes with LifeOS Cloud...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.banner, { backgroundColor: 'rgba(217, 119, 6, 0.2)', borderColor: '#D97706' }]}>
      <Ionicons name="cloud-offline" size={15} color="#FBBF24" />
      <Text style={[styles.text, { color: '#FEF3C7' }]} numberOfLines={1}>
        Offline Mode — {pendingCount > 0 ? `${pendingCount} mutation(s) queued` : 'Browsing local cache'}
      </Text>
      <TouchableOpacity
        onPress={() => SyncStatusManager.syncNow()}
        style={styles.retryBtn}
        accessibilityRole="button"
        accessibilityLabel="Retry cloud sync"
      >
        <Text style={styles.retryText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 4,
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    flexShrink: 1,
  },
  retryBtn: {
    backgroundColor: '#D97706',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginLeft: 'auto',
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
});
