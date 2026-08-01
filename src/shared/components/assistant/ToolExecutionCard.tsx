import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';

export function ToolExecutionCard({ toolName }: { toolName: string }) {
  const { theme } = useAppTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.background }]}>
      <Ionicons name="cog-outline" size={14} color={theme.colors.primary} />
      <Text style={[styles.text, { color: theme.colors.text }]}>Executed {toolName}</Text>
      <Ionicons name="checkmark-circle" size={14} color="green" style={{ marginLeft: 'auto' }} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', padding: 8, borderRadius: 6, marginBottom: 4, gap: 8 },
  text: { fontSize: 12, fontFamily: 'monospace' }
});
