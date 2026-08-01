import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { Payment, IPayment } from '../models/Payment';
import { MoneyLent, IMoneyLent } from '../models/MoneyLent';
import { MoneyBorrowed, IMoneyBorrowed } from '../models/MoneyBorrowed';
import { ExpenseCategory, IExpenseCategory } from '../models/ExpenseCategory';
import mongoose from 'mongoose';

export class PaymentRepository extends BaseRepository<IPayment> {
  constructor() {
    super(Payment);
  }

  async getAnalytics(userId: string) {
    const userFilter = { userId: userId, isDeleted: false };
    
    const [monthly, categories, paymentMethods, recentTransactions] = await Promise.all([
      this.model.aggregate([
        { $match: userFilter },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m", date: "$date" } },
            total: { $sum: "$amount" }
          }
        },
        { $sort: { _id: -1 } },
        { $limit: 12 }
      ]),
      this.model.aggregate([
        { $match: userFilter },
        {
          $group: {
            _id: "$category",
            total: { $sum: "$amount" }
          }
        },
        { $sort: { total: -1 } }
      ]),
      this.model.aggregate([
        { $match: userFilter },
        {
          $group: {
            _id: "$paymentMethod",
            total: { $sum: "$amount" }
          }
        },
        { $sort: { total: -1 } }
      ]),
      this.model.find(userFilter).sort({ date: -1 }).limit(5)
    ]);

    const totalExpenses = monthly.reduce((acc, curr) => acc + curr.total, 0);

    return {
      summary: { totalExpenses },
      monthly,
      categories,
      paymentMethods,
      recentTransactions
    };
  }
}

export class MoneyLentRepository extends BaseRepository<IMoneyLent> {
  constructor() {
    super(MoneyLent);
  }
  
  async getPendingLoans(userId: string) {
    return this.model.find({ userId, isDeleted: false, status: 'pending' }).sort({ date: -1 });
  }
}

export class MoneyBorrowedRepository extends BaseRepository<IMoneyBorrowed> {
  constructor() {
    super(MoneyBorrowed);
  }
  
  async getPendingBorrowings(userId: string) {
    return this.model.find({ userId, isDeleted: false, status: 'pending' }).sort({ date: -1 });
  }
}

export class ExpenseCategoryRepository extends BaseRepository<IExpenseCategory> {
  constructor() {
    super(ExpenseCategory);
  }
}
