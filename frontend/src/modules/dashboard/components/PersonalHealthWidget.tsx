import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';
import { useHealthDashboard } from '@/modules/personal/api/hooks';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function PersonalHealthWidget() {
  const { theme } = useAppTheme();
  const navigation = useNavigation<any>();
  const { data: dashboard } = useHealthDashboard();

  if (!dashboard || (dashboard.familyCount === 0 && (!dashboard.medicineToday || dashboard.medicineToday.length === 0))) {
    return null; // Do not render if no personal health data
  }

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
      onPress={() => navigation.navigate('PersonalStack', { screen: 'PersonalDashboard' })}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons name="heart-outline" size={20} color={theme.colors.danger || '#ef4444'} />
          <Text style={[styles.title, { color: theme.colors.text }]}>Family & Wellness</Text>
        </View>
        <Ionicons name="chevron-forward" size={16} color={theme.colors.text + '60'} />
      </View>

      <Text style={[styles.summaryText, { color: theme.colors.text + '90' }]}>
        {dashboard.medicineToday && dashboard.medicineToday.length > 0
          ? `${dashboard.medicineToday.length} active medications today • ${dashboard.familyCount} family profiles`
          : `${dashboard.familyCount} family members recorded`}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { padding: 14, borderRadius: 14, borderWidth: 1, marginBottom: 12 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  title: { fontSize: 15, fontWeight: '700' },
  summaryText: { fontSize: 13 },
});
