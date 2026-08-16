import React from 'react';
import { View, ScrollView, TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

interface EntityFormProps {
  children: React.ReactNode;
  onSubmit: () => void;
  isSubmitting?: boolean;
  submitLabel?: string;
  error?: any;
}

export function EntityForm({ children, onSubmit, isSubmitting, submitLabel = 'Save', error }: EntityFormProps) {
  const { theme } = useAppTheme();
  
  const msg = error?.response?.data?.message || error?.message || (typeof error === 'string' ? error : undefined);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {children}
        {msg ? <Text style={[styles.errorText, { color: theme.colors.danger }]}>{msg}</Text> : null}
      </ScrollView>
      <View style={[styles.footer, { borderTopColor: theme.colors.border, backgroundColor: theme.colors.card }]}>
        <TouchableOpacity 
          style={[styles.button, { backgroundColor: theme.colors.primary }, isSubmitting && { opacity: 0.7 }]} 
          onPress={onSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>{submitLabel}</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 32 },
  errorText: { marginTop: 16, textAlign: 'center', fontWeight: 'bold' },
  footer: { padding: 16, borderTopWidth: 1 },
  button: { height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});
