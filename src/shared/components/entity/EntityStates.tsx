import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';

export const EntityLoadingState = ({ message = 'Loading...' }: { message?: string }) => {
  const { theme } = useAppTheme();
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      <Text style={[styles.text, { color: theme.colors.text }]}>{message}</Text>
    </View>
  );
};

export const EntityErrorState = ({ error, onRetry }: { error: any; onRetry?: () => void }) => {
  const { theme } = useAppTheme();
  const msg = error?.response?.data?.message || error?.message || 'An unexpected error occurred';
  return (
    <View style={styles.container}>
      <Ionicons name="alert-circle-outline" size={48} color={theme.colors.danger} />
      <Text style={[styles.text, { color: theme.colors.danger, marginTop: 12, textAlign: 'center' }]} >
        {msg}
      </Text>
      {onRetry && (
        <TouchableOpacity style={[styles.button, { backgroundColor: theme.colors.primary }]} onPress={onRetry}>
          <Text style={styles.buttonText}>Retry</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export const EntityEmptyState = ({ title = 'No data found', subtitle = 'Try adjusting your filters or create a new item.', icon = 'file-tray-outline', actionLabel, onAction }: { title?: string; subtitle?: string; icon?: any; actionLabel?: string; onAction?: () => void }) => {
  const { theme } = useAppTheme();
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={64} color={theme.colors.border} />
      <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: theme.colors.text }]}>{subtitle}</Text>
      {onAction && actionLabel && (
        <TouchableOpacity style={[styles.button, { backgroundColor: theme.colors.primary }]} onPress={onAction}>
          <Text style={styles.buttonText}>{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, minHeight: 200 },
  text: { marginTop: 16, fontSize: 16 },
  title: { marginTop: 16, fontSize: 18, fontWeight: 'bold' },
  subtitle: { marginTop: 8, fontSize: 14, opacity: 0.7, textAlign: 'center' },
  button: { marginTop: 24, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  buttonText: { color: 'white', fontWeight: 'bold' }
});
