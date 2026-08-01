import { BaseService } from '../../../shared/services/BaseService';
import { PaymentRepository, MoneyLentRepository, MoneyBorrowedRepository, ExpenseCategoryRepository } from '../repositories/finance.repository';

export class PaymentService extends BaseService<any> {
  constructor(private readonly paymentRepo: PaymentRepository) {
    super(paymentRepo);
  }

  async getDashboardAnalytics(userId: string) {
    return this.paymentRepo.getAnalytics(userId);
  }
}

export class MoneyLentService extends BaseService<any> {
  constructor(private readonly moneyLentRepo: MoneyLentRepository) {
    super(moneyLentRepo);
  }

  async getPending(userId: string) {
    return this.moneyLentRepo.getPendingLoans(userId);
  }

  async addRepayment(id: string, amount: number, date: Date, notes?: string) {
    const loan = await this.moneyLentRepo.findById(id);
    if (!loan) throw new Error('Loan not found');
    
    loan.history.push({ amount, date, notes });
    loan.paidAmount += amount;
    
    if (loan.paidAmount >= loan.totalAmount) {
      loan.status = 'completed';
    }
    
    await loan.save();
    return loan;
  }
}

export class MoneyBorrowedService extends BaseService<any> {
  constructor(private readonly moneyBorrowedRepo: MoneyBorrowedRepository) {
    super(moneyBorrowedRepo);
  }

  async getPending(userId: string) {
    return this.moneyBorrowedRepo.getPendingBorrowings(userId);
  }

  async addRepayment(id: string, amount: number, date: Date, notes?: string) {
    const borrowing = await this.moneyBorrowedRepo.findById(id);
    if (!borrowing) throw new Error('Borrowing not found');
    
    borrowing.history.push({ amount, date, notes });
    borrowing.paidAmount += amount;
    
    if (borrowing.paidAmount >= borrowing.totalAmount) {
      borrowing.status = 'completed';
    }
    
    await borrowing.save();
    return borrowing;
  }
}

export class ExpenseCategoryService extends BaseService<any> {
  constructor(private readonly expenseCategoryRepo: ExpenseCategoryRepository) {
    super(expenseCategoryRepo);
  }
}
