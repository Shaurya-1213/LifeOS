import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { SyncStatusCard } from '../../../shared/components/sync/SyncStatusCard';

export function SyncDashboardScreen() {
  const { theme } = useAppTheme();
  
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Sync & Storage</Text>
      <ScrollView contentContainerStyle={styles.content}>
        <SyncStatusCard />
        <Text style={{ color: theme.colors.text, marginTop: 16 }}>Pending Operations: 0</Text>
      </ScrollView>
    </View>
  );
}

export function ConflictResolutionScreen() {
  const { theme } = useAppTheme();
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center' }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Resolve Conflicts</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 28, fontWeight: 'bold', padding: 24, paddingTop: 60 },
  content: { padding: 16 }
});
