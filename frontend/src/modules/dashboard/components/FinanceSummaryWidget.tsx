import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useFinanceAnalytics } from '../../finance/hooks/useFinance';
import { useAppTheme } from '@/theme/ThemeProvider';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export function FinanceSummaryWidget() {
  const { theme } = useAppTheme();
  const { data, isLoading, error } = useFinanceAnalytics();
  const navigation = useNavigation<any>();

  if (isLoading) {
    return <Text style={{ color: theme.colors.text }}>Loading Finance...</Text>;
  }

  if (error) {
    return <Text style={{ color: theme.colors.danger }}>Failed to load finance summary.</Text>;
  }

  const summary = data?.summary;
  if (!summary) {
    return (
      <View style={[styles.emptyContainer, { backgroundColor: theme.colors.card }]}>
        <Text style={{ color: theme.colors.text + '80' }}>No finance data available.</Text>
      </View>
    );
  }

  return (
    <TouchableOpacity 
      style={[styles.widget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
      onPress={() => navigation.navigate('FinanceDashboard')}
    >
      <View style={styles.iconContainer}>
        <Ionicons name="wallet-outline" size={24} color={theme.colors.primary} />
      </View>
      <View style={{ marginLeft: 16, flex: 1 }}>
        <Text style={{ color: theme.colors.text + '80', fontSize: 14 }}>Total Expenses</Text>
        <Text style={{ color: theme.colors.text, fontSize: 24, fontWeight: 'bold' }}>
          ${summary.totalExpenses?.toLocaleString() || '0'}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={theme.colors.text + '80'} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  widget: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  iconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(0,0,0,0.05)', alignItems: 'center', justifyContent: 'center' },
  emptyContainer: { padding: 16, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }
});
