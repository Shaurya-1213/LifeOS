import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

interface EntityFieldProps {
  label: string;
  value: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  multiline?: boolean;
  keyboardType?: 'default' | 'numeric' | 'email-address';
  readonly?: boolean;
  editable?: boolean;
}

export function EntityField({
  label,
  value,
  onChangeText,
  placeholder,
  multiline,
  keyboardType,
  readonly,
  editable = true,
}: EntityFieldProps) {
  const { theme } = useAppTheme();

  if (readonly) {
    return (
      <View style={styles.container}>
        <Text style={[styles.label, { color: theme.colors.text }]}>{label}</Text>
        <Text style={[styles.value, { color: theme.colors.text }]}>{value || '—'}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.colors.text }]}>{label}</Text>
      <TextInput
        style={[
          styles.input, 
          { color: theme.colors.text, borderColor: theme.colors.border },
          !editable && { opacity: 0.6, backgroundColor: theme.colors.border + '20' },
          multiline && { height: 100, textAlignVertical: 'top' }
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.text + '80'}
        multiline={multiline}
        keyboardType={keyboardType}
        editable={editable}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: 'bold', marginBottom: 8, opacity: 0.8 },
  value: { fontSize: 16 },
  input: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 16, height: 48, fontSize: 16 }
});
