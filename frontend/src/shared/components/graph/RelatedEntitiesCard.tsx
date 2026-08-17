import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { GraphConnectionList } from './GraphConnectionList';
import { GraphConnectionItem } from './GraphConnectionCard';

interface Props {
  title: string;
  connections: GraphConnectionItem[];
}

export function RelatedEntitiesCard({ title, connections }: Props) {
  const { theme } = useAppTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
      <GraphConnectionList connections={connections} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 16, borderWidth: 1, marginTop: 12 },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
});
