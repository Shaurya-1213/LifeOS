import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { useMoneyLent } from '../hooks/useFinance';
import { TransactionList, TransactionItemProps } from '../components/TransactionList';
import { useTheme } from '../../../theme/ThemeProvider';

export const MoneyLentListScreen = ({ navigation }: any) => {
  const { colors } = useTheme();
  const { data, isLoading } = useMoneyLent();

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const transactions: TransactionItemProps[] = (data || []).map(p => ({
    id: p._id,
    title: p.person,
    subtitle: p.status === 'pending' ? 'Pending' : 'Completed',
    amount: p.totalAmount,
    date: p.date,
    type: 'lent',
    onPress: (id) => navigation.navigate('MoneyLentDetails', { id })
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TransactionList data={transactions} searchPlaceholder="Search loans..." emptyText="No money lent found." />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
