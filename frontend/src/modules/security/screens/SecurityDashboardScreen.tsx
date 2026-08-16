import React from 'react';
import { ScrollView, View, Text, StyleSheet, RefreshControl } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useSecurityHealth, useSessions, useApiKeys, useRevokeSession, useRevokeApiKey } from '../api/hooks';
import { SecurityHealthCard } from '@/shared/components/security/SecurityHealthCard';
import { SessionCard } from '@/shared/components/security/SessionCard';
import { ApiKeyCard } from '@/shared/components/security/ApiKeyCard';

export function SecurityDashboardScreen() {
  const { theme } = useAppTheme();
  
  const { data: health, isLoading: isHealthLoading, refetch: refetchHealth } = useSecurityHealth();
  const { data: sessions, isLoading: isSessionsLoading, refetch: refetchSessions } = useSessions();
  const { data: apiKeys, isLoading: isApiKeysLoading, refetch: refetchApiKeys } = useApiKeys();

  const revokeSessionMutation = useRevokeSession();
  const revokeApiKeyMutation = useRevokeApiKey();

  const onRefresh = React.useCallback(() => {
    refetchHealth();
    refetchSessions();
    refetchApiKeys();
  }, [refetchHealth, refetchSessions, refetchApiKeys]);

  const isRefreshing = isHealthLoading || isSessionsLoading || isApiKeysLoading;

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} />}
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Security Center</Text>
        
        <SecurityHealthCard health={health} isLoading={isHealthLoading} />

        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Active Sessions</Text>
        {sessions?.map(session => (
          <SessionCard 
            key={session._id} 
            session={session} 
            onRevoke={(id) => revokeSessionMutation.mutate(id)} 
          />
        ))}

        <Text style={[styles.sectionTitle, { color: theme.colors.text, marginTop: 16 }]}>API Keys</Text>
        {apiKeys?.map(key => (
          <ApiKeyCard 
            key={key._id} 
            apiKey={key} 
            onRevoke={(id) => revokeApiKeyMutation.mutate(id)} 
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 }
});
