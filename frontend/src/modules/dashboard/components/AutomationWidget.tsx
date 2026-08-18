import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useWorkflows, useWorkflowExecutions, useRetryExecution } from '../../workflows/api/hooks';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { HapticService } from '@/core/feedback/HapticService';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

export function AutomationWidget() {
  const { theme } = useAppTheme();
  const { data: workflowsData, isLoading: isWfLoading } = useWorkflows();
  const { data: executionsData, isLoading: isExecLoading, refetch: refetchExec } = useWorkflowExecutions();
  const retryMutation = useRetryExecution();
  const navigation = useNavigation<any>();

  const [dismissedSuggestion, setDismissedSuggestion] = useState(false);

  if (isWfLoading || isExecLoading) {
    return (
      <View style={[styles.loadingBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={{ color: theme.colors.text + '80', fontSize: 13 }}>Loading Automations & Triggers...</Text>
      </View>
    );
  }

  const workflows: any[] = Array.isArray(workflowsData) ? workflowsData : [];
  const executions: any[] = Array.isArray(executionsData) ? executionsData : [];

  const activeCount = workflows.filter(w => w.isActive).length;
  const scheduledCount = workflows.filter(w => w.trigger?.type === 'SCHEDULED' && w.isActive).length;
  const attentionExecutions = executions.filter(e => e.status === 'WAITING_CONFIRMATION' || e.status === 'FAILED');
  const needsAttentionCount = attentionExecutions.length;

  const failedExecution = executions.find(e => e.status === 'FAILED');
  const pendingConfirmation = executions.find(e => e.status === 'WAITING_CONFIRMATION');

  const handleRetry = async (executionId: string) => {
    try {
      HapticService.selection();
      await retryMutation.mutateAsync(executionId);
      HapticService.success();
      useToastStore.getState().showToast('Retrying failed automation', 'success');
      refetchExec();
    } catch (e: any) {
      HapticService.error();
      useToastStore.getState().showToast(e?.message || 'Retry failed', 'error');
    }
  };

  return (
    <View style={styles.container}>
      {/* Automation Metrics Summary */}
      <View style={[styles.summaryCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <View style={styles.rowBetween}>
          <View style={styles.row}>
            <Ionicons name="git-network-outline" size={18} color={theme.colors.primary} />
            <Text style={[styles.summaryTitle, { color: theme.colors.text }]}>Automations & Triggers</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Automations')}>
            <Text style={[styles.viewAllText, { color: theme.colors.primary }]}>View Center</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.pillRow}>
          <View style={[styles.statPill, { backgroundColor: theme.colors.primary + '15' }]}>
            <Text style={[styles.statNum, { color: theme.colors.primary }]}>{activeCount}</Text>
            <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Active</Text>
          </View>

          <View style={[styles.statPill, { backgroundColor: '#10B98115' }]}>
            <Text style={[styles.statNum, { color: '#10B981' }]}>{scheduledCount}</Text>
            <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Scheduled</Text>
          </View>

          <View style={[styles.statPill, { backgroundColor: needsAttentionCount > 0 ? '#EF444415' : '#6B728015' }]}>
            <Text style={[styles.statNum, { color: needsAttentionCount > 0 ? '#EF4444' : '#6B7280' }]}>
              {needsAttentionCount}
            </Text>
            <Text style={[styles.statLabel, { color: theme.colors.text + '80' }]}>Attention</Text>
          </View>
        </View>
      </View>

      {/* Confirmation Required Alert */}
      {pendingConfirmation && (
        <TouchableOpacity
          style={[styles.alertCard, { backgroundColor: '#FEF3C7', borderColor: '#F59E0B' }]}
          onPress={() => navigation.navigate('WorkflowExecutionDetails', { id: pendingConfirmation.executionId || pendingConfirmation._id })}
        >
          <View style={styles.rowBetween}>
            <View style={styles.row}>
              <Ionicons name="shield-checkmark" size={18} color="#D97706" />
              <Text style={styles.alertTitle}>Human Confirmation Needed</Text>
            </View>
            <Text style={styles.alertActionText}>Review</Text>
          </View>
          <Text style={styles.alertSub} numberOfLines={2}>
            {pendingConfirmation.confirmationPayload?.description || 'A sensitive action is paused waiting for your approval.'}
          </Text>
        </TouchableOpacity>
      )}

      {/* Failed Automation Card */}
      {failedExecution && !pendingConfirmation && (
        <View style={[styles.alertCard, { backgroundColor: theme.colors.danger + '10', borderColor: theme.colors.danger }]}>
          <View style={styles.rowBetween}>
            <View style={styles.row}>
              <Ionicons name="alert-circle" size={18} color={theme.colors.danger} />
              <Text style={[styles.alertTitle, { color: theme.colors.danger }]}>
                {failedExecution.workflowName || 'Failed Automation'}
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.retryPill, { backgroundColor: theme.colors.primary }]}
              onPress={() => handleRetry(failedExecution.executionId || failedExecution._id)}
            >
              <Text style={styles.retryPillText}>Retry</Text>
            </TouchableOpacity>
          </View>
          <Text style={[styles.alertSub, { color: theme.colors.text + '90' }]} numberOfLines={1}>
            {failedExecution.lastError || 'Execution failed during action chain.'}
          </Text>
        </View>
      )}

      {/* Suggested Automation Card */}
      {!dismissedSuggestion && !pendingConfirmation && (
        <View style={[styles.suggestCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <View style={styles.rowBetween}>
            <View style={styles.row}>
              <Ionicons name="sparkles" size={16} color="#8B5CF6" />
              <Text style={[styles.suggestTitle, { color: theme.colors.text }]}>Suggested Automation</Text>
            </View>
            <TouchableOpacity onPress={() => setDismissedSuggestion(true)}>
              <Ionicons name="close" size={16} color={theme.colors.text + '60'} />
            </TouchableOpacity>
          </View>
          <Text style={[styles.suggestDesc, { color: theme.colors.text + '80' }]}>
            Auto-plan itinerary when a trip is added within 14 days.
          </Text>
          <View style={styles.suggestBtnRow}>
            <TouchableOpacity
              style={[styles.suggestBtn, { backgroundColor: theme.colors.primary }]}
              onPress={() => {
                useToastStore.getState().showToast('AI Automation proposal created', 'success');
                setDismissedSuggestion(true);
              }}
            >
              <Text style={styles.suggestBtnText}>Create Automation</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  loadingBox: { padding: 16, borderRadius: 10, borderWidth: 1, alignItems: 'center' },
  summaryCard: { padding: 14, borderRadius: 12, borderWidth: 1 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },
  summaryTitle: { fontSize: 14, fontWeight: '700', marginLeft: 6 },
  viewAllText: { fontSize: 12, fontWeight: '600' },
  pillRow: { flexDirection: 'row', gap: 8, marginTop: 10 },
  statPill: { flex: 1, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 8, alignItems: 'center' },
  statNum: { fontSize: 16, fontWeight: '700' },
  statLabel: { fontSize: 11, fontWeight: '500', marginTop: 1 },
  alertCard: { padding: 12, borderRadius: 10, borderWidth: 1 },
  alertTitle: { fontSize: 13, fontWeight: '700', marginLeft: 6, color: '#92400E' },
  alertActionText: { fontSize: 12, fontWeight: '700', color: '#B45309' },
  alertSub: { fontSize: 12, marginTop: 4, lineHeight: 16, color: '#78350F' },
  retryPill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  retryPillText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  suggestCard: { padding: 12, borderRadius: 10, borderWidth: 1 },
  suggestTitle: { fontSize: 13, fontWeight: '700', marginLeft: 6 },
  suggestDesc: { fontSize: 12, marginTop: 4, lineHeight: 16 },
  suggestBtnRow: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 8 },
  suggestBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  suggestBtnText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' }
});
