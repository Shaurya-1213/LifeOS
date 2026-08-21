import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface AssistantComposerProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  isLoading?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
}

export function AssistantComposer({
  value,
  onChangeText,
  onSubmit,
  isLoading = false,
  onFocus,
  onBlur,
}: AssistantComposerProps) {
  const [isFocused, setIsFocused] = useState(false);
  const canSend = value.trim().length > 0 && !isLoading;

  const handleFocus = () => {
    setIsFocused(true);
    onFocus?.();
  };

  const handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  return (
    <View style={[styles.capsule, isFocused && styles.capsuleFocused]}>
      {/* Left: Sparkle Icon */}
      <Ionicons
        name="sparkles"
        size={18}
        color={isFocused ? '#818CF8' : 'rgba(255, 255, 255, 0.6)'}
        style={styles.leftIcon}
      />

      {/* Center: Input */}
      <TextInput
        style={styles.input}
        placeholder="Ask anything..."
        placeholderTextColor="rgba(255, 255, 255, 0.45)"
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        onFocus={handleFocus}
        onBlur={handleBlur}
        returnKeyType="send"
        editable={!isLoading}
        multiline={false}
        autoCapitalize="sentences"
        selectionColor="#818CF8"
      />

      {/* Right: Circular Send Button */}
      <TouchableOpacity
        style={[styles.sendButton, canSend && styles.sendButtonActive]}
        onPress={onSubmit}
        disabled={!canSend}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel="Send message to LifeOS AI"
      >
        {isLoading ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <Ionicons
            name="arrow-up"
            size={20}
            color={canSend ? '#FFFFFF' : 'rgba(255, 255, 255, 0.4)'}
          />
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  capsule: {
    height: 56,
    borderRadius: 28,
    backgroundColor: '#0F1626',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 6,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.5,
        shadowRadius: 12,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  capsuleFocused: {
    borderColor: '#818CF8',
    backgroundColor: '#131B30',
  },
  leftIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: '100%',
    color: '#FFFFFF',
    fontSize: 16,
    paddingVertical: 0,
    fontWeight: '400',
  },
  sendButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonActive: {
    backgroundColor: '#3B82F6',
  },
});
