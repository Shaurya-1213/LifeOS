import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useSystemStatusStore } from '@/core/system/SystemStatusStore';
import { Ionicons } from '@expo/vector-icons';

export function SystemHealthWidget() {
  const { theme } = useAppTheme();
  const isOnline = useSystemStatusStore((s) => s.isOnline);
  const syncStatus = useSystemStatusStore((s) => s.syncStatus);
  const automationState = useSystemStatusStore((s) => s.automationState);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Ionicons name="pulse-outline" size={18} color={theme.colors.primary} />
          <Text style={[styles.title, { color: theme.colors.text }]}>System Health</Text>
        </View>
        <View style={[styles.statusPill, { backgroundColor: isOnline ? '#10B98120' : '#EF444420' }]}>
          <View style={[styles.statusDot, { backgroundColor: isOnline ? '#10B981' : '#EF4444' }]} />
          <Text style={[styles.statusText, { color: isOnline ? '#10B981' : '#EF4444' }]}>
            {isOnline ? 'Online' : 'Offline'}
          </Text>
        </View>
      </View>

      <View style={styles.grid}>
        <View style={[styles.metricCard, { backgroundColor: theme.colors.background }]}>
          <Text style={[styles.metricLabel, { color: theme.colors.text + '80' }]}>API & DB</Text>
          <Text style={[styles.metricValue, { color: '#10B981' }]}>Healthy</Text>
        </View>

        <View style={[styles.metricCard, { backgroundColor: theme.colors.background }]}>
          <Text style={[styles.metricLabel, { color: theme.colors.text + '80' }]}>Sync Engine</Text>
          <Text style={[styles.metricValue, { color: syncStatus === 'CONFLICT' ? '#F59E0B' : '#10B981' }]}>
            {syncStatus}
          </Text>
        </View>

        <View style={[styles.metricCard, { backgroundColor: theme.colors.background }]}>
          <Text style={[styles.metricLabel, { color: theme.colors.text + '80' }]}>Automation</Text>
          <Text style={[styles.metricValue, { color: automationState === 'ENABLED' ? '#10B981' : '#F59E0B' }]}>
            {automationState}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginVertical: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    gap: 5,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    gap: 8,
  },
  metricCard: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 11,
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 12,
    fontWeight: '700',
  },
});
