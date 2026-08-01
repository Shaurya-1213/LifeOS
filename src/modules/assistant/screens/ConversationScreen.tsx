import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, ScrollView, StyleSheet, Text } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useChat } from '../api/hooks';
import { AssistantMessage } from '../../../shared/components/assistant/AssistantMessage';
import { Ionicons } from '@expo/vector-icons';

export function ConversationScreen() {
  const { theme } = useAppTheme();
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const { mutate: sendChat, isPending } = useChat();

  const handleSend = () => {
    if (!prompt.trim()) return;
    
    // Optimistic user message
    setMessages(prev => [...prev, { role: 'user', text: prompt }]);
    
    sendChat({ prompt }, {
      onSuccess: (data) => {
        setMessages(prev => [...prev, { role: 'assistant', ...data.response }]);
      }
    });
    setPrompt('');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView contentContainerStyle={styles.list}>
        {messages.map((msg, idx) => (
          msg.role === 'assistant' 
            ? <AssistantMessage key={idx} message={msg} /> 
            : <View key={idx} style={[styles.userBubble, { backgroundColor: theme.colors.primary }]}><Text style={{ color: 'white' }}>{msg.text}</Text></View>
        ))}
        {isPending && <Text style={{ color: theme.colors.text, padding: 16 }}>LifeOS is thinking...</Text>}
      </ScrollView>

      <View style={[styles.inputArea, { borderTopColor: theme.colors.border, backgroundColor: theme.colors.card }]}>
        <TextInput
          style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.border }]}
          placeholder="Ask LifeOS anything..."
          placeholderTextColor={theme.colors.text + '80'}
          value={prompt}
          onChangeText={setPrompt}
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity style={[styles.sendBtn, { backgroundColor: theme.colors.primary }]} onPress={handleSend}>
          <Ionicons name="send" size={16} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { paddingVertical: 16, flexGrow: 1, justifyContent: 'flex-end' },
  userBubble: { alignSelf: 'flex-end', padding: 12, borderRadius: 12, marginHorizontal: 16, marginBottom: 16, maxWidth: '80%' },
  inputArea: { flexDirection: 'row', padding: 12, borderTopWidth: 1, alignItems: 'center', gap: 8 },
  input: { flex: 1, borderWidth: 1, borderRadius: 20, paddingHorizontal: 16, height: 40 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' }
});
