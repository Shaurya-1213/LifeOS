import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { ApiKey } from '../../../modules/security/types';

interface Props {
  apiKey: ApiKey;
  onRevoke: (id: string) => void;
}

export function ApiKeyCard({ apiKey, onRevoke }: Props) {
  const { theme } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <View style={styles.info}>
        <Ionicons name="key-outline" size={24} color={theme.colors.primary} />
        <View style={styles.details}>
          <Text style={[styles.name, { color: theme.colors.text }]}>{apiKey.name}</Text>
          <Text style={[styles.prefix, { color: theme.colors.text + '80' }]}>{apiKey.prefix}••••••••</Text>
        </View>
      </View>
      <TouchableOpacity onPress={() => onRevoke(apiKey._id)} style={styles.revokeBtn}>
        <Text style={{ color: '#ef4444', fontWeight: 'bold' }}>Revoke</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  info: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  details: { marginLeft: 12 },
  name: { fontSize: 16, fontWeight: 'bold' },
  prefix: { fontSize: 14, marginTop: 4, fontFamily: 'monospace' },
  revokeBtn: { padding: 8 }
});
