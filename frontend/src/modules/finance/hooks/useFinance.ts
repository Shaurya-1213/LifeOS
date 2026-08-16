import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { financeApi } from '../api/finance.endpoints';
import { IExpenseCategory, IPayment, IMoneyLent, IMoneyBorrowed } from '../types';

export const useFinanceAnalytics = () => {
  return useQuery({
    queryKey: ['finance', 'analytics'],
    queryFn: financeApi.getAnalytics,
  });
};

export const useExpenseCategories = () => {
  return useQuery({
    queryKey: ['finance', 'categories'],
    queryFn: financeApi.getCategories,
  });
};

export const usePayments = () => {
  return useQuery({
    queryKey: ['finance', 'payments'],
    queryFn: financeApi.getPayments,
  });
};

export const usePayment = (id: string) => {
  return useQuery({
    queryKey: ['finance', 'payments', id],
    queryFn: () => financeApi.getPaymentById(id),
    enabled: !!id,
  });
};

export const useCreatePayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: financeApi.createPayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['finance', 'payments'] });
      queryClient.invalidateQueries({ queryKey: ['finance', 'analytics'] });
    },
  });
};

export const useUpdatePayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: FormData }) => financeApi.updatePayment(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['finance', 'payments'] });
      queryClient.invalidateQueries({ queryKey: ['finance', 'payments', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['finance', 'analytics'] });
    },
  });
};

export const useDeletePayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: financeApi.deletePayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['finance', 'payments'] });
      queryClient.invalidateQueries({ queryKey: ['finance', 'analytics'] });
    },
  });
};

export const useMoneyLent = () => {
  return useQuery({
    queryKey: ['finance', 'lent'],
    queryFn: financeApi.getLent,
  });
};

export const useCreateMoneyLent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: financeApi.createLent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['finance', 'lent'] });
      queryClient.invalidateQueries({ queryKey: ['finance', 'analytics'] });
    },
  });
};

export const useAddRepaymentLent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { amount: number; date: string; notes?: string } }) => financeApi.repayLent(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['finance', 'lent'] });
      queryClient.invalidateQueries({ queryKey: ['finance', 'lent', variables.id] });
    },
  });
};

export const useMoneyBorrowed = () => {
  return useQuery({
    queryKey: ['finance', 'borrowed'],
    queryFn: financeApi.getBorrowed,
  });
};

export const useCreateMoneyBorrowed = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: financeApi.createBorrowed,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['finance', 'borrowed'] });
      queryClient.invalidateQueries({ queryKey: ['finance', 'analytics'] });
    },
  });
};

export const useAddRepaymentBorrowed = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { amount: number; date: string; notes?: string } }) => financeApi.repayBorrowed(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['finance', 'borrowed'] });
      queryClient.invalidateQueries({ queryKey: ['finance', 'borrowed', variables.id] });
    },
  });
};
