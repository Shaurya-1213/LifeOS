import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  ActivityIndicator,
  Platform,
  StatusBar,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useChat } from '../api/hooks';
import { AssistantMessage } from '../../../shared/components/assistant/AssistantMessage';
import { Ionicons } from '@expo/vector-icons';

// UI-02 Production Components
import { AssistantHeader } from '../components/AssistantHeader';
import { TryAskingSection } from '../components/TryAskingSection';
import { HelpFeatureGrid } from '../components/HelpFeatureGrid';
import { AssistantEmptyGraphic } from '../components/AssistantEmptyGraphic';
import { AssistantComposer } from '../components/AssistantComposer';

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

export function ConversationScreen() {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [prompt, setPrompt] = useState('');
  const [conversationId, setConversationId] = useState<string | undefined>();
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const scrollViewRef = useRef<ScrollView>(null);
  const { mutate: sendChat, isPending } = useChat();

  // Keyboard height listener for seamless positioning
  useEffect(() => {
    const showSub = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      (e) => {
        setKeyboardHeight(e.endCoordinates.height);
        setTimeout(() => {
          scrollViewRef.current?.scrollToEnd({ animated: true });
        }, 80);
      }
    );
    const hideSub = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        setKeyboardHeight(0);
      }
    );
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const handleSendPrompt = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isPending) return;

    setErrorMessage(null);
    setLastFailedPrompt(null);

    // Optimistic user message
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setPrompt('');

    sendChat(
      { prompt: trimmed, conversationId },
      {
        onSuccess: (data) => {
          if (data?.conversationId) {
            setConversationId(data.conversationId);
          }
          if (data?.response) {
            setMessages((prev) => [
              ...prev,
              {
                role: 'assistant',
                text: data.response.text,
                toolsUsed: data.response.toolsUsed,
                contextSources: data.response.contextSources,
                reasoningSummary: data.response.reasoningSummary,
                suggestedFollowUps: data.response.suggestedFollowUps,
                providerUsed: data.response.providerUsed,
                confidence: data.response.confidence,
              },
            ]);
          }
        },
        onError: (err: any) => {
          const msg =
            err.response?.data?.message ||
            err.message ||
            'Failed to get response from LifeOS AI.';
          setErrorMessage(msg);
          setLastFailedPrompt(trimmed);
        },
      }
    );
  };

  const handleRetry = () => {
    if (lastFailedPrompt) {
      handleSendPrompt(lastFailedPrompt);
    }
  };

  const handleResetHistory = () => {
    setMessages([]);
    setConversationId(undefined);
    setErrorMessage(null);
  };

  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, [messages, isPending]);

  // Elevate composer so it floats comfortably above the center More button
  const composerBottom =
    keyboardHeight > 0
      ? keyboardHeight + (Platform.OS === 'ios' ? 16 : 18)
      : Math.max(insets.bottom + 112, 120);

  const bottomPadding = keyboardHeight > 0
    ? keyboardHeight + 100
    : Math.max(insets.bottom + 175, 195);

  return (
    <View style={[styles.container, { backgroundColor: '#020508' }]}>
      <StatusBar barStyle="light-content" backgroundColor="#020508" translucent={false} />

      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: Math.max(insets.top, Platform.OS === 'ios' ? 12 : 8),
            paddingBottom: bottomPadding,
          },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Top Glass Header */}
        <AssistantHeader onHistoryPress={handleResetHistory} />

        {/* Try Asking Section */}
        <View style={styles.topSectionGap} />
        <TryAskingSection onSelectPrompt={handleSendPrompt} />

        {/* Feature 2x2 Grid */}
        <HelpFeatureGrid onSelectFeature={handleSendPrompt} />

        {/* Messages or Central Empty State Graphic */}
        {messages.length === 0 ? (
          <AssistantEmptyGraphic />
        ) : (
          <View style={styles.conversationContainer}>
            {messages.map((msg, idx) =>
              msg.role === 'assistant' ? (
                <AssistantMessage
                  key={idx}
                  message={msg}
                  onSelectFollowUp={handleSendPrompt}
                />
              ) : (
                <View key={idx} style={styles.userBubble}>
                  <Text style={styles.userText}>{msg.text}</Text>
                </View>
              )
            )}
          </View>
        )}

        {/* Thinking Indicator */}
        {isPending && (
          <View style={styles.thinkingContainer}>
            <ActivityIndicator size="small" color="#818CF8" />
            <Text style={styles.thinkingText}>
              LifeOS AI is gathering context and executing domain tools...
            </Text>
          </View>
        )}

        {/* Error Notice */}
        {errorMessage && (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle" size={18} color="#ef4444" />
            <Text style={styles.errorText}>{errorMessage}</Text>
            {lastFailedPrompt && (
              <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
                <Text style={styles.retryText}>Retry</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </ScrollView>

      {/* Floating AI Composer elevated comfortably above the center More button */}
      <View
        style={[
          styles.composerWrapper,
          {
            bottom: composerBottom,
          },
        ]}
      >
        <AssistantComposer
          value={prompt}
          onChangeText={setPrompt}
          onSubmit={() => handleSendPrompt(prompt)}
          isLoading={isPending}
          onFocus={() => {
            setTimeout(() => {
              scrollViewRef.current?.scrollToEnd({ animated: true });
            }, 100);
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020508',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  topSectionGap: {
    height: 8,
  },
  conversationContainer: {
    paddingVertical: 12,
  },
  userBubble: {
    alignSelf: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderBottomRightRadius: 4,
    marginHorizontal: 16,
    marginBottom: 16,
    maxWidth: '82%',
    backgroundColor: '#4F46E5',
  },
  userText: {
    color: '#FFFFFF',
    fontSize: 15,
    lineHeight: 21,
  },
  thinkingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 14,
    borderRadius: 16,
    backgroundColor: 'rgba(99, 102, 241, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(129, 140, 248, 0.2)',
  },
  thinkingText: {
    fontSize: 13,
    color: '#A5B4FC',
    flex: 1,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderWidth: 1,
    borderColor: '#ef4444',
  },
  errorText: {
    flex: 1,
    color: '#ef4444',
    fontSize: 13,
  },
  retryButton: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#ef4444',
    borderRadius: 6,
  },
  retryText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '700',
  },
  composerWrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 900,
  },
});
