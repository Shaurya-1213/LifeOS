import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { usePayments } from '../hooks/useFinance';
import { TransactionList, TransactionItemProps } from '../components/TransactionList';
import { useAppTheme } from '../../../theme/ThemeProvider';

export const PaymentListScreen = ({ navigation }: any) => {
  const { theme } = useAppTheme(); const colors = theme.colors;
  const { data, isLoading } = usePayments();

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const transactions: TransactionItemProps[] = (data || []).map((p: any) => ({
    id: p._id,
    title: p.reason,
    subtitle: p.category,
    amount: p.amount,
    date: p.date,
    type: 'payment',
    onPress: (id: any) => navigation.navigate('PaymentDetails', { id })
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TransactionList data={transactions} searchPlaceholder="Search payments..." emptyText="No payments found." />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
