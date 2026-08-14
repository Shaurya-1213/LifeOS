import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

interface Props {
  metric: string;
  currentValue: number;
  previousValue: number;
  changePercentage: number;
  direction: 'UP' | 'DOWN' | 'FLAT';
}

export function TrendChart({ metric, currentValue, previousValue, changePercentage, direction }: Props) {
  const { theme } = useAppTheme();
  
  const color = direction === 'UP' ? 'green' : direction === 'DOWN' ? 'red' : theme.colors.text;
  
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
      <Text style={[styles.metric, { color: theme.colors.text }]}>{metric}</Text>
      <View style={styles.row}>
        <Text style={[styles.currentValue, { color: theme.colors.text }]}>{currentValue}</Text>
        <View style={[styles.changeBadge, { backgroundColor: color + '20' }]}>
          <Text style={[styles.changeText, { color }]}>
            {direction === 'UP' ? '↑' : direction === 'DOWN' ? '↓' : '→'} {Math.abs(changePercentage).toFixed(1)}%
          </Text>
        </View>
      </View>
      <Text style={[styles.previousValue, { color: theme.colors.text + '80' }]}>Previous: {previousValue}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  metric: { fontSize: 14, fontWeight: 'bold', marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  currentValue: { fontSize: 28, fontWeight: 'bold' },
  changeBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  changeText: { fontSize: 12, fontWeight: 'bold' },
  previousValue: { fontSize: 12, marginTop: 8 }
});
