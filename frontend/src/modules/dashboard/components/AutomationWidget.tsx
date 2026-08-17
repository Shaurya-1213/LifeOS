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
    return (
      <View style={[styles.loadingBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={{ color: theme.colors.text + '80' }}>Loading Automations...</Text>
      </View>
    );
  }

  if (error) {
    return null;
  }

  const executions = Array.isArray(data) ? data : [];

  if (executions.length === 0) {
    return (
      <TouchableOpacity 
        style={[styles.emptyContainer, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
        onPress={() => navigation.navigate('Automations')}
      >
        <Ionicons name="git-merge-outline" size={20} color={theme.colors.primary} />
        <Text style={{ color: theme.colors.text + '80', marginLeft: 10, fontSize: 13 }}>No active automations. Tap to create one.</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View>
      {executions.slice(0, 2).map((execution: any) => {
        const isSuccess = execution.status === 'Completed' || execution.status === 'Success';
        const isFailed = execution.status === 'Failed' || execution.status === 'Error';
        const statusColor = isSuccess ? '#10B981' : (isFailed ? theme.colors.danger : theme.colors.primary);

        return (
          <TouchableOpacity 
            key={execution.id || execution._id} 
            style={[styles.widget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
            onPress={() => navigation.navigate('Automations')}
          >
            <View style={[styles.iconContainer, { backgroundColor: theme.colors.primary + '20' }]}>
              <Ionicons name="git-merge-outline" size={20} color={theme.colors.primary} />
            </View>
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={{ color: theme.colors.text, fontWeight: '600' }} numberOfLines={1}>
                {execution.workflowName || execution.workflowId || 'Workflow Execution'}
              </Text>
              <Text style={{ color: theme.colors.text + '80', fontSize: 11, marginTop: 2 }}>
                {execution.trigger || 'Event Trigger'} • {new Date(execution.startTime || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
              <Text style={{ color: statusColor, fontSize: 11, fontWeight: '700' }}>
                {execution.status || 'Pending'}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  widget: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  loadingBox: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12, alignItems: 'center' },
  iconContainer: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  emptyContainer: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, marginLeft: 8 }
});
