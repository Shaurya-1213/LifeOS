import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';

export function WorkflowCard({ workflow }: { workflow: any }) {
  const { theme } = useAppTheme();

  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.header}>
        <Ionicons name="git-merge-outline" size={20} color={theme.colors.primary} />
        <Text style={[styles.title, { color: theme.colors.text }]}>{workflow.name}</Text>
        {workflow.isActive && <View style={[styles.activeDot, { backgroundColor: 'green' }]} />}
      </View>
      <Text style={[styles.description, { color: theme.colors.text + '80' }]}>{workflow.description}</Text>
      <View style={styles.footer}>
        <Text style={[styles.version, { color: theme.colors.text + '60' }]}>v{workflow.version}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 12 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  title: { fontSize: 16, fontWeight: 'bold', flex: 1 },
  activeDot: { width: 8, height: 8, borderRadius: 4 },
  description: { fontSize: 14, marginBottom: 12 },
  footer: { flexDirection: 'row', justifyContent: 'flex-end' },
  version: { fontSize: 12, fontFamily: 'monospace' }
});
