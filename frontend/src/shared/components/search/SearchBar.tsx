import React, { useState, useEffect } from 'react';
import { View, TextInput, StyleSheet, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';

type SearchState = 'idle' | 'focused' | 'typing' | 'searching' | 'results' | 'offline' | 'error';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onClear?: () => void;
  isLoading?: boolean;
  error?: Error | null;
}

export function SearchBar({ value, onChangeText, onFocus, onBlur, onClear, isLoading, error }: SearchBarProps) {
  const { theme } = useAppTheme();
  const [state, setState] = useState<SearchState>('idle');

  useEffect(() => {
    if (error) setState('error');
    else if (isLoading) setState('searching');
    else if (value.length > 0) setState('results');
    else setState('idle');
  }, [value, isLoading, error]);

  const handleFocus = () => {
    setState('focused');
    onFocus?.();
  };

  const handleChange = (text: string) => {
    setState(text.length > 0 ? 'typing' : 'focused');
    onChangeText(text);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: state === 'focused' || state === 'typing' ? theme.colors.primary : theme.colors.border }]}>
      <Ionicons name="search" size={20} color={theme.colors.text + '80'} style={styles.icon} />
      <TextInput
        style={[styles.input, { color: theme.colors.text }]}
        placeholder="Search everything..."
        placeholderTextColor={theme.colors.text + '80'}
        value={value}
        onChangeText={handleChange}
        onFocus={handleFocus}
        onBlur={onBlur}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {isLoading ? (
        <ActivityIndicator size="small" color={theme.colors.primary} style={styles.rightIcon} />
      ) : value.length > 0 ? (
        <Ionicons name="close-circle" size={20} color={theme.colors.text + '80'} onPress={onClear} style={styles.rightIcon} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
  },
  icon: { marginRight: 8 },
  rightIcon: { marginLeft: 8 },
  input: { flex: 1, fontSize: 16, height: '100%' },
});
