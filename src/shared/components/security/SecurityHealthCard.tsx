import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { SecurityHealth } from '../../../modules/security/types';

interface Props {
  health: SecurityHealth | undefined;
  isLoading: boolean;
}

export function SecurityHealthCard({ health, isLoading }: Props) {
  const { theme } = useAppTheme();

  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={{ color: theme.colors.text }}>Loading security health...</Text>
      </View>
    );
  }

  if (!health) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'HEALTHY': return '#10b981'; // Green
      case 'WARNING': return '#f59e0b'; // Yellow
      case 'CRITICAL': return '#ef4444'; // Red
      default: return theme.colors.text;
    }
  };

  const statusColor = getStatusColor(health.status);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.header}>
        <Ionicons name="shield-checkmark" size={24} color={statusColor} />
        <Text style={[styles.title, { color: theme.colors.text }]}>Security Health</Text>
      </View>
      <View style={styles.metricsRow}>
        <MetricItem label="Status" value={health.status} color={statusColor} theme={theme} />
        <MetricItem label="Active Sessions" value={health.activeSessions.toString()} theme={theme} />
        <MetricItem label="API Keys" value={health.activeApiKeys.toString()} theme={theme} />
        <MetricItem label="Alerts" value={health.unresolvedAlerts.toString()} color={health.unresolvedAlerts > 0 ? '#ef4444' : theme.colors.text} theme={theme} />
      </View>
    </View>
  );
}

function MetricItem({ label, value, color, theme }: any) {
  return (
    <View style={styles.metricItem}>
      <Text style={[styles.metricValue, { color: color || theme.colors.primary }]}>{value}</Text>
      <Text style={[styles.metricLabel, { color: theme.colors.text + '80' }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 18, fontWeight: 'bold', marginLeft: 8 },
  metricsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  metricItem: { alignItems: 'center' },
  metricValue: { fontSize: 18, fontWeight: 'bold' },
  metricLabel: { fontSize: 12, marginTop: 4 }
});
