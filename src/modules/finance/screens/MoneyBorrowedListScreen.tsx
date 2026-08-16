import React from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { useMoneyBorrowed } from '../hooks/useFinance';
import { TransactionList, TransactionItemProps } from '../components/TransactionList';
import { useAppTheme } from '../../../theme/ThemeProvider';

export const MoneyBorrowedListScreen = ({ navigation }: any) => {
  const { theme } = useAppTheme(); const colors = theme.colors;
  const { data, isLoading } = useMoneyBorrowed();

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  const transactions: TransactionItemProps[] = (data || []).map((p: any) => ({
    id: p._id,
    title: p.person,
    subtitle: p.status === 'pending' ? 'Pending' : 'Completed',
    amount: p.totalAmount,
    date: p.date,
    type: 'borrowed',
    onPress: (id: any) => navigation.navigate('MoneyBorrowedDetails', { id })
  }));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TransactionList data={transactions} searchPlaceholder="Search borrowings..." emptyText="No money borrowed found." />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
