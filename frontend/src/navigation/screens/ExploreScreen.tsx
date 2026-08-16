import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';

export function ExploreScreen() {
  const { theme } = useAppTheme();

  return (
    <RootLayout scrollable>
      <View style={styles.container}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Explore Screen</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text }]}>Module: Navigation Hub</Text>
        <Text style={[styles.version, { color: theme.colors.text }]}>v0.1.0-alpha</Text>
      </View>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', minHeight: 300 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 16, marginBottom: 8 },
  version: { fontSize: 12, opacity: 0.5, marginBottom: 24 }
});
