export interface IBaseModel {
  _id: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
  isDeleted: boolean;
  deletedAt?: string;
  version: number;
}

export interface IExpenseCategory extends IBaseModel {
  name: string;
  color: string;
  icon: string;
  userId: string;
}

export interface IPayment extends IBaseModel {
  amount: number;
  category: string;
  paymentMethod: string;
  reason: string;
  date: string;
  notes?: string;
  receiptImage?: string;
  userId: string;
}

export interface IRepayment {
  amount: number;
  date: string;
  notes?: string;
}

export interface IMoneyLent extends IBaseModel {
  person: string;
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  date: string;
  dueDate?: string;
  status: 'pending' | 'completed';
  notes?: string;
  userId: string;
  history: IRepayment[];
}

export interface IMoneyBorrowed extends IBaseModel {
  person: string;
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  date: string;
  dueDate?: string;
  status: 'pending' | 'completed';
  notes?: string;
  userId: string;
  history: IRepayment[];
}

export interface IFinanceAnalytics {
  summary: { totalExpenses: number };
  monthly: { _id: string; total: number }[];
  categories: { _id: string; total: number }[];
  paymentMethods: { _id: string; total: number }[];
  recentTransactions: IPayment[];
  pendingLoans: IMoneyLent[];
  pendingBorrowings: IMoneyBorrowed[];
}
