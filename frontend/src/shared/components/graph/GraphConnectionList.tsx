import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { GraphConnectionCard, GraphConnectionItem } from './GraphConnectionCard';

interface Props {
  connections: GraphConnectionItem[];
  emptyText?: string;
}

export function GraphConnectionList({ connections, emptyText = 'No connections found' }: Props) {
  const { theme } = useAppTheme();

  if (!connections || connections.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={[styles.emptyText, { color: theme.colors.text + '80' }]}>{emptyText}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {connections.map((item) => (
        <GraphConnectionCard key={item.id || item.name} connection={item} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 6 },
  emptyContainer: { paddingVertical: 12, alignItems: 'center' },
  emptyText: { fontSize: 13, fontStyle: 'italic' },
});
