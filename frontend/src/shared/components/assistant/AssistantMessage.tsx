import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { ToolExecutionCard } from './ToolExecutionCard';

interface AssistantMessageProps {
  message: {
    text: string;
    toolsUsed?: string[];
    contextSources?: string[];
    reasoningSummary?: string;
    suggestedFollowUps?: string[];
    providerUsed?: string;
    confidence?: number;
  };
  onSelectFollowUp?: (prompt: string) => void;
}

export function AssistantMessage({ message, onSelectFollowUp }: AssistantMessageProps) {
  const { theme } = useAppTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.avatar, { backgroundColor: theme.colors.primary }]}>
        <Ionicons name="sparkles" size={16} color="white" />
      </View>
      <View style={[styles.bubble, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        {message.providerUsed ? (
          <View style={styles.providerBadge}>
            <Text style={[styles.providerText, { color: theme.colors.primary }]}>
              {message.providerUsed}
            </Text>
          </View>
        ) : null}

        <Text style={[styles.bodyText, { color: theme.colors.text }]}>{message.text}</Text>

        {message.reasoningSummary ? (
          <Text style={[styles.reasoning, { color: theme.colors.text + '99' }]}>
            💡 {message.reasoningSummary}
          </Text>
        ) : null}

        {message.toolsUsed && message.toolsUsed.length > 0 ? (
          <View style={[styles.tools, { borderTopColor: theme.colors.border }]}>
            {message.toolsUsed.map((t: string) => (
              <ToolExecutionCard key={t} toolName={t} />
            ))}
          </View>
        ) : null}

        {message.contextSources && message.contextSources.length > 0 ? (
          <Text style={[styles.sources, { color: theme.colors.text + '70' }]}>
            Context Sources: {message.contextSources.join(', ')}
          </Text>
        ) : null}

        {message.suggestedFollowUps && message.suggestedFollowUps.length > 0 && onSelectFollowUp ? (
          <View style={styles.followUpsContainer}>
            <Text style={[styles.followUpTitle, { color: theme.colors.text + '80' }]}>Suggested:</Text>
            <View style={styles.chipsRow}>
              {message.suggestedFollowUps.map((prompt, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.chip, { borderColor: theme.colors.primary + '50', backgroundColor: theme.colors.primary + '15' }]}
                  onPress={() => onSelectFollowUp(prompt)}
                >
                  <Text style={[styles.chipText, { color: theme.colors.primary }]}>💬 {prompt}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginBottom: 16, paddingHorizontal: 16, maxWidth: '92%' },
  avatar: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 10, marginTop: 4 },
  bubble: { flex: 1, padding: 14, borderRadius: 16, borderWidth: 1 },
  providerBadge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, backgroundColor: 'rgba(59, 130, 246, 0.1)', marginBottom: 8 },
  providerText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  bodyText: { fontSize: 15, lineHeight: 22 },
  reasoning: { marginTop: 8, fontSize: 12, fontStyle: 'italic' },
  tools: { marginTop: 10, borderTopWidth: 1, paddingTop: 8 },
  sources: { marginTop: 8, fontSize: 10, fontStyle: 'italic' },
  followUpsContainer: { marginTop: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#e2e8f0', paddingTop: 8 },
  followUpTitle: { fontSize: 11, fontWeight: '600', marginBottom: 6 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, borderWidth: 1 },
  chipText: { fontSize: 12, fontWeight: '500' }
});
