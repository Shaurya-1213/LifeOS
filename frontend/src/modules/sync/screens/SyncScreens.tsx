import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator, Platform } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { SyncStatusCard } from '../../../shared/components/sync/SyncStatusCard';
import { SyncQueue, QueuedSyncOperation } from '../state/SyncQueue';
import { useSyncStore } from '../state/SyncStore';
import { SyncStatusManager } from '../state/SyncStatusManager';
import { useSyncConflicts } from '../api/hooks';
import { SyncEndpoints } from '../api/sync.endpoints';
import { Ionicons } from '@expo/vector-icons';
import { useQueryClient } from '@tanstack/react-query';

export function SyncDashboardScreen() {
  const { theme } = useAppTheme();
  const [queueItems, setQueueItems] = useState<QueuedSyncOperation[]>([]);
  const pendingCount = useSyncStore((s) => s.pendingCount);
  const isSyncing = useSyncStore((s) => s.isSyncing);

  const refreshQueue = async () => {
    await SyncQueue.initialize();
    setQueueItems(SyncQueue.getAll());
    useSyncStore.getState().updateCounts();
  };

  useEffect(() => {
    refreshQueue();
  }, [pendingCount, isSyncing]);

  const handleRetry = async (opId: string) => {
    await SyncQueue.retry(opId);
    await refreshQueue();
    await SyncStatusManager.syncNow();
  };

  const handleRemove = async (opId: string) => {
    await SyncQueue.remove(opId);
    await refreshQueue();
  };

  const handleClearAll = async () => {
    await SyncQueue.clear();
    await refreshQueue();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Sync & Storage</Text>
        {queueItems.length > 0 && (
          <TouchableOpacity onPress={handleClearAll} style={styles.clearBtn}>
            <Text style={{ color: '#EF4444', fontSize: 13, fontWeight: '600' }}>Clear Queue</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <SyncStatusCard />

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Queued Mutations ({queueItems.length})
          </Text>
          <TouchableOpacity onPress={refreshQueue} style={styles.refreshIconBtn}>
            <Ionicons name="refresh" size={16} color={theme.colors.text + '80'} />
          </TouchableOpacity>
        </View>

        {queueItems.length === 0 ? (
          <View style={[styles.emptyCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <Ionicons name="checkmark-circle-outline" size={36} color="#16A34A" />
            <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>Queue is Empty</Text>
            <Text style={[styles.emptySubtitle, { color: theme.colors.text + '80' }]}>
              All offline operations have been successfully synchronized with the backend.
            </Text>
          </View>
        ) : (
          queueItems.map((item) => (
            <View
              key={item.operationId}
              style={[styles.itemCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
            >
              <View style={styles.itemHeader}>
                <View style={styles.badgeRow}>
                  <View style={[
                    styles.opBadge,
                    { backgroundColor: item.operationType === 'Delete' ? '#FEE2E2' : item.operationType === 'Update' ? '#FEF3C7' : '#DCFCE7' }
                  ]}>
                    <Text style={[
                      styles.opBadgeText,
                      { color: item.operationType === 'Delete' ? '#DC2626' : item.operationType === 'Update' ? '#D97706' : '#16A34A' }
                    ]}>
                      {item.operationType}
                    </Text>
                  </View>
                  <Text style={[styles.entityType, { color: theme.colors.text }]}>
                    {item.entityType} ({item.entityId})
                  </Text>
                </View>
                <View style={styles.actions}>
                  <TouchableOpacity onPress={() => handleRetry(item.operationId)} style={styles.actionIcon}>
                    <Ionicons name="refresh" size={18} color={theme.colors.primary} />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleRemove(item.operationId)} style={styles.actionIcon}>
                    <Ionicons name="trash-outline" size={18} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </View>
              <Text style={[styles.timestamp, { color: theme.colors.text + '60' }]}>
                Created: {new Date(item.createdAt).toLocaleTimeString()} • Status: {item.status} (Retries: {item.retryCount})
              </Text>
              {item.lastError && (
                <Text style={styles.errorText}>Error: {item.lastError}</Text>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

export function ConflictResolutionScreen() {
  const { theme } = useAppTheme();
  const queryClient = useQueryClient();
  const { data: conflicts = [], isLoading, refetch } = useSyncConflicts();
  const [resolvingId, setResolvingId] = useState<string | null>(null);

  const handleResolve = async (conflictId: string, strategy: 'ClientWins' | 'ServerWins') => {
    setResolvingId(conflictId);
    try {
      await SyncEndpoints.resolveConflict(conflictId, { strategy });
      queryClient.invalidateQueries({ queryKey: ['sync', 'conflicts'] });
      queryClient.invalidateQueries({ queryKey: ['sync', 'status'] });
      refetch();
    } finally {
      setResolvingId(null);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Resolve Conflicts</Text>
      <ScrollView contentContainerStyle={styles.content}>
        {isLoading ? (
          <ActivityIndicator size="large" color={theme.colors.primary} style={{ marginTop: 40 }} />
        ) : conflicts.length === 0 ? (
          <View style={[styles.emptyCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <Ionicons name="shield-checkmark-outline" size={40} color="#16A34A" />
            <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>No Active Conflicts</Text>
            <Text style={[styles.emptySubtitle, { color: theme.colors.text + '80' }]}>
              All offline operations reconciled seamlessly via LastWriteWins.
            </Text>
          </View>
        ) : (
          conflicts.map((c: any) => (
            <View
              key={c.conflictId || c._id}
              style={[styles.conflictCard, { backgroundColor: theme.colors.card, borderColor: '#FECACA' }]}
            >
              <View style={styles.conflictHeader}>
                <Ionicons name="alert-circle" size={20} color="#EF4444" />
                <Text style={[styles.conflictTitle, { color: theme.colors.text }]}>
                  {c.domain} • {c.category || 'Update Collision'}
                </Text>
              </View>
              <Text style={[styles.conflictEntity, { color: theme.colors.text + '80' }]}>
                Entity ID: {c.entityId}
              </Text>

              <View style={styles.payloadBox}>
                <Text style={styles.payloadLabel}>Client Version (Local):</Text>
                <Text style={styles.payloadCode}>{JSON.stringify(c.clientPayload || {}, null, 2)}</Text>
              </View>

              <View style={styles.payloadBox}>
                <Text style={styles.payloadLabel}>Server Version (Cloud):</Text>
                <Text style={styles.payloadCode}>{JSON.stringify(c.serverPayload || {}, null, 2)}</Text>
              </View>

              <View style={styles.resolutionActions}>
                <TouchableOpacity
                  style={[styles.resolveBtn, { backgroundColor: theme.colors.primary }]}
                  onPress={() => handleResolve(c.conflictId || c._id, 'ClientWins')}
                  disabled={resolvingId === (c.conflictId || c._id)}
                >
                  <Text style={styles.resolveBtnText}>Accept Client Version</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.resolveBtn, { backgroundColor: '#64748B' }]}
                  onPress={() => handleResolve(c.conflictId || c._id, 'ServerWins')}
                  disabled={resolvingId === (c.conflictId || c._id)}
                >
                  <Text style={styles.resolveBtnText}>Keep Server Version</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 50 },
  title: { fontSize: 26, fontWeight: 'bold' },
  clearBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, backgroundColor: '#FEE2E2' },
  content: { padding: 16 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold' },
  refreshIconBtn: { padding: 4 },
  emptyCard: { padding: 24, borderRadius: 14, borderWidth: 1, alignItems: 'center', marginTop: 10 },
  emptyTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 8 },
  emptySubtitle: { fontSize: 13, textAlign: 'center', marginTop: 4, lineHeight: 18 },
  itemCard: { padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 10 },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badgeRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  opBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  opBadgeText: { fontSize: 11, fontWeight: 'bold' },
  entityType: { fontSize: 13, fontWeight: '600' },
  actions: { flexDirection: 'row', gap: 8 },
  actionIcon: { padding: 4 },
  timestamp: { fontSize: 11, marginTop: 6 },
  errorText: { fontSize: 11, color: '#EF4444', marginTop: 4 },
  conflictCard: { padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 16 },
  conflictHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  conflictTitle: { fontSize: 15, fontWeight: 'bold' },
  conflictEntity: { fontSize: 12, marginTop: 4, marginBottom: 10 },
  payloadBox: { backgroundColor: 'rgba(0,0,0,0.04)', padding: 10, borderRadius: 8, marginBottom: 8 },
  payloadLabel: { fontSize: 11, fontWeight: 'bold', color: '#64748B', marginBottom: 2 },
  payloadCode: { fontSize: 11, fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' },
  resolutionActions: { flexDirection: 'row', gap: 8, marginTop: 8 },
  resolveBtn: { flex: 1, paddingVertical: 9, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  resolveBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
});
