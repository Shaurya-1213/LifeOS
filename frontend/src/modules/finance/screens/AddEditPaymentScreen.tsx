import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { z } from 'zod';
import { TransactionForm } from '../components/TransactionForm';
import { useCreatePayment, useUpdatePayment } from '../hooks/useFinance';
import { useAppTheme } from '../../../theme/ThemeProvider';
import { useToastStore } from '@/shared/components/feedback/FeedbackToast';

const paymentFormSchema = z.object({
  amount: z.number().positive('Amount must be greater than 0'),
  category: z.string().min(1, 'Category is required'),
  paymentMethod: z.string().min(1, 'Payment method is required'),
  reason: z.string().min(1, 'Reason / Description is required'),
  date: z.string().datetime(),
  notes: z.string().optional(),
});

export const AddEditPaymentScreen = ({ route, navigation }: any) => {
  const { theme } = useAppTheme();
  const colors = theme.colors;
  const payment = route?.params?.payment;
  const showToast = useToastStore((s) => s.showToast);
  
  const createMutation = useCreatePayment();
  const updateMutation = useUpdatePayment();

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const handleSubmit = (data: any) => {
    const formData = new FormData() as any;
    Object.keys(data).forEach(key => {
      if (data[key] !== undefined && data[key] !== null) {
        formData.append(key, data[key]);
      }
    });

    if (payment) {
      updateMutation.mutate({ id: payment._id, data: formData }, {
        onSuccess: () => {
          showToast('Payment updated successfully', 'success');
          navigation.goBack();
        },
        onError: (err: any) => {
          showToast(err?.response?.data?.message || err?.message || 'Failed to update payment', 'error');
        }
      });
    } else {
      createMutation.mutate(formData, {
        onSuccess: () => {
          showToast('Payment added successfully', 'success');
          navigation.goBack();
        },
        onError: (err: any) => {
          showToast(err?.response?.data?.message || err?.message || 'Failed to create payment', 'error');
        }
      });
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <TransactionForm 
        schema={paymentFormSchema}
        defaultValues={payment || { date: new Date().toISOString() }}
        onSubmit={handleSubmit}
        submitLabel={payment ? (isSubmitting ? "Updating..." : "Update Payment") : (isSubmitting ? "Adding..." : "Add Payment")}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
