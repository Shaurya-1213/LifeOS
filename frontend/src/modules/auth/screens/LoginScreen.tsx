import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { RootLayout } from '@/shared/components/RootLayout';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useAuth } from '@/core/auth/AuthProvider';

export function LoginScreen() {
  const { theme } = useAppTheme();
  const { login } = useAuth();
  
  const [email, setEmail] = useState('admin@lifeos.com');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setIsLoading(true);
    setError('');
    try {
      await login(email, password);
    } catch (e: any) {
      setError(e.response?.data?.message || 'Failed to login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <RootLayout scrollable>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={[styles.title, { color: theme.colors.text }]}>LifeOS</Text>
          <Text style={[styles.subtitle, { color: theme.colors.text }]}>Sign in to your account</Text>
          
          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: theme.colors.text }]}>Email</Text>
            <TextInput
              style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.border }]}
              value={email}
              onChangeText={setEmail}
              placeholder="admin@lifeos.com"
              placeholderTextColor={theme.colors.text + '80'}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: theme.colors.text }]}>Password</Text>
            <TextInput
              style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.border }]}
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              placeholderTextColor={theme.colors.text + '80'}
              secureTextEntry
            />
          </View>

          {error ? <Text style={[styles.errorText, { color: theme.colors.danger }]}>{error}</Text> : null}

          <TouchableOpacity 
            style={[styles.loginButton, { backgroundColor: theme.colors.primary }]} 
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text style={styles.loginButtonText}>Sign In</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </RootLayout>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  card: { padding: 24, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.05)' },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, marginBottom: 32, textAlign: 'center', opacity: 0.7 },
  inputContainer: { marginBottom: 16 },
  label: { fontSize: 14, marginBottom: 8, fontWeight: '600' },
  input: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 16, height: 48, fontSize: 16 },
  errorText: { marginBottom: 16, textAlign: 'center', fontWeight: '500' },
  loginButton: { height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  loginButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' }
});
