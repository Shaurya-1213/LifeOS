import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

export function TimelineHeader({ dateStr }: { dateStr: string }) {
  const { theme } = useAppTheme();
  
  return (
    <View style={styles.container}>
      <Text style={[styles.date, { color: theme.colors.text }]}>
        {new Date(dateStr).toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 12, paddingHorizontal: 16, marginBottom: 8 },
  date: { fontSize: 18, fontWeight: 'bold' }
});
