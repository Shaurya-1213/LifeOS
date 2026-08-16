import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

export function TimelineHomeScreen() {
  const { theme } = useAppTheme();
  
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Timeline</Text>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={{ color: theme.colors.text }}>Your chronoligcal activity feed will appear here.</Text>
      </ScrollView>
    </View>
  );
}

export function TimelineDetailsScreen() {
  const { theme } = useAppTheme();
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center' }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Event Details</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 28, fontWeight: 'bold', padding: 24, paddingTop: 60 },
  content: { padding: 16 }
});
