import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useAuth } from '@/core/auth/AuthProvider';

export function HomeScreen() {
  const { theme } = useAppTheme();
  const { logout } = useAuth();

  return (
    <RootLayout scrollable>
      <View style={styles.container}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Home Screen</Text>
        <Text style={[styles.subtitle, { color: theme.colors.text }]}>Module: Dashboard</Text>
        <Text style={[styles.version, { color: theme.colors.text }]}>v0.1.0-alpha</Text>
        
        <Button title="Logout" onPress={logout} />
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
