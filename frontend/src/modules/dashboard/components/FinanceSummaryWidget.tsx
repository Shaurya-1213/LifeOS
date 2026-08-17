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
    return (
      <View style={[styles.loadingBox, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
        <Text style={{ color: theme.colors.text + '80' }}>Loading Finance summary...</Text>
      </View>
    );
  }

  if (error) {
    return null;
  }

  const summary = data?.summary;

  return (
    <TouchableOpacity 
      style={[styles.widget, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
      onPress={() => navigation.navigate('Finance', { screen: 'FinanceDashboard' })}
    >
      <View style={[styles.iconContainer, { backgroundColor: theme.colors.primary + '20' }]}>
        <Ionicons name="wallet-outline" size={24} color={theme.colors.primary} />
      </View>
      <View style={{ marginLeft: 16, flex: 1 }}>
        <Text style={{ color: theme.colors.text + '80', fontSize: 13 }}>Monthly Expenses</Text>
        <Text style={{ color: theme.colors.text, fontSize: 22, fontWeight: 'bold' }}>
          ${(summary?.totalExpenses || 0).toLocaleString()}
        </Text>
        <Text style={{ color: theme.colors.text + '60', fontSize: 11, marginTop: 2 }}>
          Track daily payments, loans, and categorized spending
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={theme.colors.text + '80'} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  widget: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 16 },
  loadingBox: { padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 16, alignItems: 'center' },
  iconContainer: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' }
});
