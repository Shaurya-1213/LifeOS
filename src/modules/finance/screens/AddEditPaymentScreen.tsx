import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { z } from 'zod';
import { TransactionForm } from '../components/TransactionForm';
import { useCreatePayment, useUpdatePayment } from '../hooks/useFinance';
import { useAppTheme } from '../../../theme/ThemeProvider';

const paymentFormSchema = z.object({
  amount: z.number().positive(),
  category: z.string().min(1),
  paymentMethod: z.string().min(1),
  reason: z.string().min(1),
  date: z.string().datetime(),
  notes: z.string().optional(),
});

export const AddEditPaymentScreen = ({ route, navigation }: any) => {
  const { theme } = useAppTheme(); const colors = theme.colors;
  const payment = route?.params?.payment;
  
  const createMutation = useCreatePayment();
  const updateMutation = useUpdatePayment();

  const handleSubmit = (data: any) => {
    // Convert JSON data to FormData here in reality for image upload
    const formData = new FormData() as any;
    Object.keys(data).forEach(key => {
      formData.append(key, data[key]);
    });

    if (payment) {
      updateMutation.mutate({ id: payment._id, data: formData }, {
        onSuccess: () => navigation.goBack()
      });
    } else {
      createMutation.mutate(formData, {
        onSuccess: () => navigation.goBack()
      });
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <TransactionForm 
        schema={paymentFormSchema}
        defaultValues={payment || { date: new Date().toISOString() }}
        onSubmit={handleSubmit}
        submitLabel={payment ? "Update Payment" : "Add Payment"}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
