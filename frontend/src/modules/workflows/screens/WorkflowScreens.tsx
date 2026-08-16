import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

export function WorkflowDashboardScreen() {
  const { theme } = useAppTheme();
  
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Automations</Text>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={{ color: theme.colors.text }}>Your Workflows will appear here.</Text>
      </ScrollView>
    </View>
  );
}

export function WorkflowBuilderScreen() {
  const { theme } = useAppTheme();
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center' }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Workflow Builder</Text>
      <Text style={{ color: theme.colors.text + '80' }}>(Visual editor coming in future update)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 28, fontWeight: 'bold', padding: 24, paddingTop: 60 },
  content: { padding: 16 }
});
