import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function PerformanceOverlay({ executionTime, totalResults }: { executionTime?: number, totalResults?: number }) {
  if (!executionTime) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{executionTime.toFixed(2)}ms | {totalResults} docs</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    right: 16,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 999
  },
  text: { color: '#0f0', fontSize: 10, fontFamily: 'monospace', fontWeight: 'bold' }
});
