import { apiClient } from '../../../core/api/client';
import { 
  IPayment, 
  IMoneyLent, 
  IMoneyBorrowed, 
  IExpenseCategory, 
  IFinanceAnalytics 
} from '../types';

// The endpoints will now use the shared apiClient which handles authentication
const client = {
  get: <T>(url: string) => apiClient.get<T>(`/finance${url}`),
  post: <T>(url: string, data?: any, config?: any) => apiClient.post<T>(`/finance${url}`, data, config),
  put: <T>(url: string, data?: any, config?: any) => apiClient.put<T>(`/finance${url}`, data, config),
  delete: <T>(url: string) => apiClient.delete<T>(`/finance${url}`),
};

export const financeApi = {
  // Analytics
  getAnalytics: async () => {
    const response = await client.get<{ data: IFinanceAnalytics }>('/analytics');
    return response.data.data;
  },

  // Categories
  getCategories: async () => {
    const response = await client.get<{ data: IExpenseCategory[] }>('/categories');
    return response.data.data;
  },
  createCategory: async (data: Partial<IExpenseCategory>) => {
    const response = await client.post<{ data: IExpenseCategory }>('/categories', data);
    return response.data.data;
  },
  deleteCategory: async (id: string) => {
    const response = await client.delete(`/categories/${id}`);
    return response.data;
  },

  // Payments
  getPayments: async () => {
    const response = await client.get<{ data: IPayment[] }>('/payments');
    return response.data.data;
  },
  getPaymentById: async (id: string) => {
    const response = await client.get<{ data: IPayment }>(`/payments/${id}`);
    return response.data.data;
  },
  createPayment: async (data: FormData) => {
    const response = await client.post<{ data: IPayment }>('/payments', data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },
  updatePayment: async (id: string, data: FormData) => {
    const response = await client.put<{ data: IPayment }>(`/payments/${id}`, data, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data.data;
  },
  deletePayment: async (id: string) => {
    const response = await client.delete(`/payments/${id}`);
    return response.data;
  },

  // Money Lent
  getLent: async () => {
    const response = await client.get<{ data: IMoneyLent[] }>('/lent');
    return response.data.data;
  },
  getLentById: async (id: string) => {
    const response = await client.get<{ data: IMoneyLent }>(`/lent/${id}`);
    return response.data.data;
  },
  createLent: async (data: Partial<IMoneyLent>) => {
    const response = await client.post<{ data: IMoneyLent }>('/lent', data);
    return response.data.data;
  },
  updateLent: async (id: string, data: Partial<IMoneyLent>) => {
    const response = await client.put<{ data: IMoneyLent }>(`/lent/${id}`, data);
    return response.data.data;
  },
  deleteLent: async (id: string) => {
    const response = await client.delete(`/lent/${id}`);
    return response.data;
  },
  repayLent: async (id: string, data: { amount: number; date: string; notes?: string }) => {
    const response = await client.post<{ data: IMoneyLent }>(`/lent/${id}/repay`, data);
    return response.data.data;
  },

  // Money Borrowed
  getBorrowed: async () => {
    const response = await client.get<{ data: IMoneyBorrowed[] }>('/borrowed');
    return response.data.data;
  },
  getBorrowedById: async (id: string) => {
    const response = await client.get<{ data: IMoneyBorrowed }>(`/borrowed/${id}`);
    return response.data.data;
  },
  createBorrowed: async (data: Partial<IMoneyBorrowed>) => {
    const response = await client.post<{ data: IMoneyBorrowed }>('/borrowed', data);
    return response.data.data;
  },
  updateBorrowed: async (id: string, data: Partial<IMoneyBorrowed>) => {
    const response = await client.put<{ data: IMoneyBorrowed }>(`/borrowed/${id}`, data);
    return response.data.data;
  },
  deleteBorrowed: async (id: string) => {
    const response = await client.delete(`/borrowed/${id}`);
    return response.data;
  },
  repayBorrowed: async (id: string, data: { amount: number; date: string; notes?: string }) => {
    const response = await client.post<{ data: IMoneyBorrowed }>(`/borrowed/${id}/repay`, data);
    return response.data.data;
  },
};
