import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';

interface EmptyStateProps {
  query: string;
  onClear: () => void;
}

export function EmptyState({ query, onClear }: EmptyStateProps) {
  const { theme } = useAppTheme();

  if (!query) return null;

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: theme.colors.primary + '15' }]}>
        <Ionicons name="search-outline" size={48} color={theme.colors.primary} />
      </View>
      <Text style={[styles.title, { color: theme.colors.text }]}>No results found</Text>
      <Text style={[styles.subtitle, { color: theme.colors.text + '80' }]}>
        We couldn't find anything matching "{query}"
      </Text>
      
      <TouchableOpacity style={[styles.btn, { backgroundColor: theme.colors.primary }]} onPress={onClear}>
        <Text style={styles.btnText}>Clear Search</Text>
      </TouchableOpacity>
      
      <View style={styles.suggestions}>
        <Text style={{ color: theme.colors.text + '80', marginBottom: 12 }}>You could try...</Text>
        <Text style={{ color: theme.colors.primary, marginBottom: 8 }}>Checking for typos</Text>
        <Text style={{ color: theme.colors.primary, marginBottom: 8 }}>Using broader terms</Text>
        <Text style={{ color: theme.colors.primary, marginBottom: 8 }}>Creating a new entry</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, marginTop: 40 },
  iconContainer: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 15, textAlign: 'center', marginBottom: 24 },
  btn: { paddingHorizontal: 24, paddingVertical: 12, borderRadius: 24 },
  btnText: { color: 'white', fontWeight: 'bold' },
  suggestions: { marginTop: 40, alignItems: 'center' }
});
