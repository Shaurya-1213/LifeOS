import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { financeApi } from '../api/finance.endpoints';
import { IExpenseCategory, IPayment, IMoneyLent, IMoneyBorrowed } from '../types';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useOfflineMutation } from '@/modules/sync/hooks/useOfflineMutation';

export const financeKeys = {
  all: (workspaceId: string = 'default') => ['finance', workspaceId] as const,
  analytics: (workspaceId: string = 'default') => [...financeKeys.all(workspaceId), 'analytics'] as const,
  categories: (workspaceId: string = 'default') => [...financeKeys.all(workspaceId), 'categories'] as const,
  payments: (workspaceId: string = 'default') => [...financeKeys.all(workspaceId), 'payments'] as const,
  payment: (workspaceId: string = 'default', id: string = '') => [...financeKeys.payments(workspaceId), id] as const,
  lent: (workspaceId: string = 'default') => [...financeKeys.all(workspaceId), 'lent'] as const,
  lentItem: (workspaceId: string = 'default', id: string = '') => [...financeKeys.lent(workspaceId), id] as const,
  borrowed: (workspaceId: string = 'default') => [...financeKeys.all(workspaceId), 'borrowed'] as const,
  borrowedItem: (workspaceId: string = 'default', id: string = '') => [...financeKeys.borrowed(workspaceId), id] as const,
};

export const useFinanceAnalytics = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: financeKeys.analytics(workspaceId),
    queryFn: financeApi.getAnalytics,
  });
};

export const useExpenseCategories = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: financeKeys.categories(workspaceId),
    queryFn: financeApi.getCategories,
  });
};

export const usePayments = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: financeKeys.payments(workspaceId),
    queryFn: financeApi.getPayments,
  });
};

export const usePayment = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: financeKeys.payment(workspaceId, id),
    queryFn: () => financeApi.getPaymentById(id),
    enabled: !!id,
  });
};

export const useCreatePayment = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: financeApi.createPayment,
    entityType: 'Payment',
    operationType: 'Create',
    invalidateQueryKeys: [
      financeKeys.all(workspaceId) as any,
      financeKeys.payments(workspaceId) as any,
      financeKeys.analytics(workspaceId) as any,
    ],
  });
};

export const useUpdatePayment = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: ({ id, data }: { id: string; data: FormData }) => financeApi.updatePayment(id, data),
    entityType: 'Payment',
    operationType: 'Update',
    getEntityId: (vars) => vars.id,
    invalidateQueryKeys: [
      financeKeys.all(workspaceId) as any,
      financeKeys.payments(workspaceId) as any,
      financeKeys.analytics(workspaceId) as any,
    ],
  });
};

export const useDeletePayment = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: financeApi.deletePayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: financeKeys.payments(workspaceId) });
      queryClient.invalidateQueries({ queryKey: financeKeys.analytics(workspaceId) });
    },
  });
};

export const useMoneyLent = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: financeKeys.lent(workspaceId),
    queryFn: financeApi.getLent,
  });
};

export const useCreateMoneyLent = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: financeApi.createLent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: financeKeys.lent(workspaceId) });
      queryClient.invalidateQueries({ queryKey: financeKeys.analytics(workspaceId) });
    },
  });
};

export const useAddRepaymentLent = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { amount: number; date: string; notes?: string } }) => financeApi.repayLent(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: financeKeys.lent(workspaceId) });
      queryClient.invalidateQueries({ queryKey: financeKeys.lentItem(workspaceId, variables.id) });
    },
  });
};

export const useMoneyBorrowed = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: financeKeys.borrowed(workspaceId),
    queryFn: financeApi.getBorrowed,
  });
};

export const useCreateMoneyBorrowed = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: financeApi.createBorrowed,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: financeKeys.borrowed(workspaceId) });
      queryClient.invalidateQueries({ queryKey: financeKeys.analytics(workspaceId) });
    },
  });
};

export const useAddRepaymentBorrowed = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { amount: number; date: string; notes?: string } }) => financeApi.repayBorrowed(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: financeKeys.borrowed(workspaceId) });
      queryClient.invalidateQueries({ queryKey: financeKeys.borrowedItem(workspaceId, variables.id) });
    },
  });
};
