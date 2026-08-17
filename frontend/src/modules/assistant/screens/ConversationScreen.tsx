import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Text,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useChat } from '../api/hooks';
import { AssistantMessage } from '../../../shared/components/assistant/AssistantMessage';
import { Ionicons } from '@expo/vector-icons';

interface MessageItem {
  role: 'user' | 'assistant';
  text: string;
  toolsUsed?: string[];
  contextSources?: string[];
  reasoningSummary?: string;
  suggestedFollowUps?: string[];
  providerUsed?: string;
  confidence?: number;
}

const STARTER_PROMPTS = [
  'What should I focus on today?',
  'What are my recent trips?',
  'What did I spend money on?',
  'Show me my intelligence insights',
  'What is my sync status?'
];

export function ConversationScreen() {
  const { theme } = useAppTheme();
  const [prompt, setPrompt] = useState('');
  const [conversationId, setConversationId] = useState<string | undefined>();
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const scrollViewRef = useRef<ScrollView>(null);
  const { mutate: sendChat, isPending } = useChat();

  const handleSendPrompt = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isPending) return;

    setErrorMessage(null);
    setLastFailedPrompt(null);

    // Optimistic user message
    setMessages(prev => [...prev, { role: 'user', text: trimmed }]);
    setPrompt('');

    sendChat(
      { prompt: trimmed, conversationId },
      {
        onSuccess: (data) => {
          if (data?.conversationId) {
            setConversationId(data.conversationId);
          }
          if (data?.response) {
            setMessages(prev => [
              ...prev,
              {
                role: 'assistant',
                text: data.response.text,
                toolsUsed: data.response.toolsUsed,
                contextSources: data.response.contextSources,
                reasoningSummary: data.response.reasoningSummary,
                suggestedFollowUps: data.response.suggestedFollowUps,
                providerUsed: data.response.providerUsed,
                confidence: data.response.confidence
              }
            ]);
          }
        },
        onError: (err: any) => {
          const msg = err.response?.data?.message || err.message || 'Failed to get response from LifeOS.';
          setErrorMessage(msg);
          setLastFailedPrompt(trimmed);
        }
      }
    );
  };

  const handleRetry = () => {
    if (lastFailedPrompt) {
      handleSendPrompt(lastFailedPrompt);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages, isPending]);

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={[
          styles.list,
          messages.length === 0 && styles.emptyList
        ]}
      >
        {messages.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={[styles.emptyIconCircle, { backgroundColor: theme.colors.primary + '15' }]}>
              <Ionicons name="sparkles" size={32} color={theme.colors.primary} />
            </View>
            <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>LifeOS Assistant</Text>
            <Text style={[styles.emptySubtitle, { color: theme.colors.text + '80' }]}>
              Context-aware intelligence connected to all your life domains.
            </Text>

            <View style={styles.starterContainer}>
              <Text style={[styles.starterHeader, { color: theme.colors.text + '70' }]}>Try asking:</Text>
              {STARTER_PROMPTS.map((starter, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.starterButton, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                  onPress={() => handleSendPrompt(starter)}
                >
                  <Text style={[styles.starterText, { color: theme.colors.text }]}>✨ {starter}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : (
          messages.map((msg, idx) =>
            msg.role === 'assistant' ? (
              <AssistantMessage
                key={idx}
                message={msg}
                onSelectFollowUp={handleSendPrompt}
              />
            ) : (
              <View
                key={idx}
                style={[styles.userBubble, { backgroundColor: theme.colors.primary }]}
              >
                <Text style={styles.userText}>{msg.text}</Text>
              </View>
            )
          )
        )}

        {isPending ? (
          <View style={[styles.thinkingContainer, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
            <ActivityIndicator size="small" color={theme.colors.primary} />
            <Text style={[styles.thinkingText, { color: theme.colors.text + '99' }]}>
              LifeOS is gathering context and executing domain tools...
            </Text>
          </View>
        ) : null}

        {errorMessage ? (
          <View style={[styles.errorContainer, { backgroundColor: 'rgba(239, 68, 68, 0.1)', borderColor: '#ef4444' }]}>
            <Ionicons name="alert-circle" size={18} color="#ef4444" />
            <Text style={styles.errorText}>{errorMessage}</Text>
            {lastFailedPrompt ? (
              <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
                <Text style={styles.retryText}>Retry</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        ) : null}
      </ScrollView>

      <View style={[styles.inputArea, { borderTopColor: theme.colors.border, backgroundColor: theme.colors.card }]}>
        <TextInput
          style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.border, backgroundColor: theme.colors.background }]}
          placeholder="Ask LifeOS anything..."
          placeholderTextColor={theme.colors.text + '80'}
          value={prompt}
          onChangeText={setPrompt}
          onSubmitEditing={() => handleSendPrompt(prompt)}
          returnKeyType="send"
        />
        <TouchableOpacity
          style={[
            styles.sendBtn,
            { backgroundColor: prompt.trim() && !isPending ? theme.colors.primary : theme.colors.primary + '50' }
          ]}
          onPress={() => handleSendPrompt(prompt)}
          disabled={!prompt.trim() || isPending}
        >
          <Ionicons name="send" size={16} color="white" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { paddingVertical: 16, paddingHorizontal: 4 },
  emptyList: { flexGrow: 1, justifyContent: 'center' },
  emptyContainer: { alignItems: 'center', paddingHorizontal: 24 },
  emptyIconCircle: { width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  emptyTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 6 },
  emptySubtitle: { fontSize: 14, textAlign: 'center', marginBottom: 24, lineHeight: 20 },
  starterContainer: { width: '100%', gap: 8 },
  starterHeader: { fontSize: 12, fontWeight: '600', marginBottom: 4, textTransform: 'uppercase' },
  starterButton: { padding: 12, borderRadius: 12, borderWidth: 1 },
  starterText: { fontSize: 14, fontWeight: '500' },
  userBubble: { alignSelf: 'flex-end', padding: 12, borderRadius: 16, borderBottomRightRadius: 4, marginHorizontal: 16, marginBottom: 16, maxWidth: '80%' },
  userText: { color: 'white', fontSize: 15, lineHeight: 21 },
  thinkingContainer: { flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 16, marginBottom: 16, padding: 12, borderRadius: 12, borderWidth: 1 },
  thinkingText: { fontSize: 13, fontStyle: 'italic' },
  errorContainer: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 16, marginBottom: 16, padding: 12, borderRadius: 12, borderWidth: 1 },
  errorText: { flex: 1, color: '#ef4444', fontSize: 13 },
  retryButton: { paddingHorizontal: 10, paddingVertical: 4, backgroundColor: '#ef4444', borderRadius: 6 },
  retryText: { color: 'white', fontSize: 12, fontWeight: '700' },
  inputArea: { flexDirection: 'row', padding: 12, borderTopWidth: 1, alignItems: 'center', gap: 8 },
  input: { flex: 1, borderWidth: 1, borderRadius: 20, paddingHorizontal: 16, height: 42, fontSize: 15 },
  sendBtn: { width: 42, height: 42, borderRadius: 21, justifyContent: 'center', alignItems: 'center' }
});
