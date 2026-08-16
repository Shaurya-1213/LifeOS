import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';

export function ExecutionCard({ execution }: { execution: any }) {
  const { theme } = useAppTheme();
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'green';
      case 'Failed': return 'red';
      case 'Running': return 'blue';
      default: return 'gray';
    }
  };

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.background, borderColor: theme.colors.border }]}>
      <View style={styles.header}>
        <Ionicons name="pulse" size={16} color={getStatusColor(execution.status)} />
        <Text style={[styles.id, { color: theme.colors.text }]}>#{execution.executionId.substring(0, 8)}</Text>
        <Text style={[styles.status, { color: getStatusColor(execution.status) }]}>{execution.status}</Text>
      </View>
      <Text style={[styles.metrics, { color: theme.colors.text + '80' }]}>
        {execution.metrics.actionsExecuted} actions executed in {execution.metrics.executionTimeMs.toFixed(0)}ms
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, borderRadius: 8, borderWidth: 1, marginBottom: 8 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 },
  id: { fontSize: 14, fontFamily: 'monospace', fontWeight: 'bold', flex: 1 },
  status: { fontSize: 12, fontWeight: 'bold' },
  metrics: { fontSize: 12 }
});
