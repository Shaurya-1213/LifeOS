import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { ToolExecutionCard } from './ToolExecutionCard';

export function AssistantMessage({ message }: { message: any }) {
  const { theme } = useAppTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.avatar, { backgroundColor: theme.colors.primary }]}>
        <Ionicons name="sparkles" size={16} color="white" />
      </View>
      <View style={[styles.bubble, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={{ color: theme.colors.text }}>{message.text}</Text>
        
        {message.toolsUsed && message.toolsUsed.length > 0 && (
          <View style={styles.tools}>
            {message.toolsUsed.map((t: string) => (
              <ToolExecutionCard key={t} toolName={t} />
            ))}
          </View>
        )}
        
        {message.contextSources && message.contextSources.length > 0 && (
          <Text style={[styles.sources, { color: theme.colors.text + '80' }]}>
            Sources: {message.contextSources.join(', ')}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginBottom: 16, paddingHorizontal: 16, maxWidth: '90%' },
  avatar: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  bubble: { padding: 12, borderRadius: 12, borderWidth: 1 },
  tools: { marginTop: 12, borderTopWidth: 1, borderTopColor: '#ccc', paddingTop: 8 },
  sources: { marginTop: 8, fontSize: 10, fontStyle: 'italic' }
});
