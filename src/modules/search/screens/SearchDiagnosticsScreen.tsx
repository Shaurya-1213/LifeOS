import React from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useSearchDiagnostics } from '../api/hooks';

export function SearchDiagnosticsScreen() {
  const { theme } = useAppTheme();
  const { data, isLoading, error } = useSearchDiagnostics();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: 'red' }}>Failed to load diagnostics</Text>
      </View>
    );
  }

  const { isHealthy, providerStatistics, cacheStatus, indexVersion } = data as any;

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Search Pipeline Diagnostics</Text>

      <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={[styles.label, { color: theme.colors.text + '80' }]}>System Status</Text>
        <Text style={[styles.value, { color: isHealthy ? 'green' : 'red' }]}>{isHealthy ? 'HEALTHY' : 'DEGRADED'}</Text>
        
        <Text style={[styles.label, { color: theme.colors.text + '80' }]}>Cache Engine</Text>
        <Text style={[styles.value, { color: theme.colors.text }]}>{cacheStatus}</Text>
        
        <Text style={[styles.label, { color: theme.colors.text + '80' }]}>Index Schema Version</Text>
        <Text style={[styles.value, { color: theme.colors.text }]}>{indexVersion}</Text>
      </View>

      <Text style={[styles.subtitle, { color: theme.colors.text }]}>Provider Telemetry</Text>
      {Object.entries(providerStatistics).map(([providerName, stats]: [string, any]) => (
        <View key={providerName} style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.value, { color: theme.colors.text, marginBottom: 8 }]}>{providerName}</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: theme.colors.text + '80' }}>Documents Indexed:</Text>
            <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>{stats.count}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
            <Text style={{ color: theme.colors.text + '80' }}>Last Sync:</Text>
            <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>{new Date(stats.lastIndexed).toLocaleTimeString()}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  subtitle: { fontSize: 18, fontWeight: 'bold', marginVertical: 16 },
  card: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  label: { fontSize: 12, textTransform: 'uppercase', marginBottom: 4 },
  value: { fontSize: 16, fontWeight: 'bold', marginBottom: 16 }
});
