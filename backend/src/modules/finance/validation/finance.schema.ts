import { z } from 'zod';

export const createExpenseCategorySchema = z.object({
  body: z.object({
    name: z.string().min(1),
    color: z.string().min(1),
    icon: z.string().min(1),
  })
});

export const createPaymentSchema = z.object({
  body: z.object({
    amount: z.number().positive(),
    category: z.string().min(1),
    paymentMethod: z.string().min(1),
    reason: z.string().min(1),
    date: z.string().datetime(),
    notes: z.string().optional(),
    receiptImage: z.string().optional(),
  })
});

export const updatePaymentSchema = z.object({
  body: z.object({
    amount: z.number().positive().optional(),
    category: z.string().min(1).optional(),
    paymentMethod: z.string().min(1).optional(),
    reason: z.string().min(1).optional(),
    date: z.string().datetime().optional(),
    notes: z.string().optional(),
    receiptImage: z.string().optional(),
  })
});

export const createLoanSchema = z.object({
  body: z.object({
    person: z.string().min(1),
    totalAmount: z.number().positive(),
    date: z.string().datetime(),
    dueDate: z.string().datetime().optional(),
    notes: z.string().optional(),
  })
});

export const addRepaymentSchema = z.object({
  body: z.object({
    amount: z.number().positive(),
    date: z.string().datetime(),
    notes: z.string().optional(),
  })
});
