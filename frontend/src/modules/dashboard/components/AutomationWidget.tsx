import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useWorkflowExecutions } from '../../workflows/api/hooks';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function AutomationWidget() {
  const { theme } = useAppTheme();
  const { data, isLoading, error } = useWorkflowExecutions();
  const navigation = useNavigation<any>();

  if (isLoading) {
    return <Text style={{ color: theme.colors.text }}>Loading Automations...</Text>;
  }

  if (error) {
    return <Text style={{ color: theme.colors.danger }}>Failed to load automations.</Text>;
  }

  if (!data || data.length === 0) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.colors.card }]}>
        <Text style={{ color: theme.colors.text + '80' }}>No active or recent automations.</Text>
      </View>
    );
  }

  return (
    <View>
      {data.slice(0, 3).map((execution: any) => (
        <TouchableOpacity 
          key={execution.id || execution._id} 
          style={[styles.widget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
        >
          <Ionicons name="git-merge-outline" size={20} color={theme.colors.primary} />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={{ color: theme.colors.text, fontWeight: 'bold' }}>{execution.workflowId}</Text>
            <Text style={{ color: theme.colors.text + '80', fontSize: 12 }}>Started • {new Date(execution.startTime).toLocaleString()}</Text>
          </View>
          <Text style={{ color: execution.status === 'Completed' ? 'green' : (execution.status === 'Failed' ? theme.colors.danger : theme.colors.primary), fontSize: 12, fontWeight: 'bold' }}>{execution.status}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  widget: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  emptyContainer: { padding: 16, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }
});
