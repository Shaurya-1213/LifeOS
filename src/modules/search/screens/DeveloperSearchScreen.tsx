import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

export function DeveloperSearchScreen({ navigation }: any) {
  const { theme } = useAppTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Search Developer Tools</Text>
      
      <TouchableOpacity 
        style={[styles.btn, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
        onPress={() => navigation.navigate('SearchDiagnostics')}
      >
        <Text style={[styles.btnTitle, { color: theme.colors.text }]}>Pipeline Diagnostics</Text>
        <Text style={[styles.btnDesc, { color: theme.colors.text + '80' }]}>View provider health and execution times</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={[styles.btnTitle, { color: theme.colors.text }]}>Trigger Global Reindex</Text>
        <Text style={[styles.btnDesc, { color: theme.colors.text + '80' }]}>Force rebuild all search indices</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.btn, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={[styles.btnTitle, { color: theme.colors.text }]}>Performance Overlay</Text>
        <Text style={[styles.btnDesc, { color: theme.colors.text + '80' }]}>Toggle UI execution metrics</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  btn: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  btnTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  btnDesc: { fontSize: 14 }
});
