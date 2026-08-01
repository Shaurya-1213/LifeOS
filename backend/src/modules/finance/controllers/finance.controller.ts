import { BaseController } from '../../../shared/controllers/BaseController';
import { PaymentService, MoneyLentService, MoneyBorrowedService, ExpenseCategoryService } from '../services/finance.service';
import { PaymentRepository, MoneyLentRepository, MoneyBorrowedRepository, ExpenseCategoryRepository } from '../repositories/finance.repository';
import { AuthRequest } from '../../../core/auth/auth';
import { Response } from 'express';
import { sendResponse } from '../../../utils/response';

const paymentRepo = new PaymentRepository();
const paymentService = new PaymentService(paymentRepo);

const moneyLentRepo = new MoneyLentRepository();
const moneyLentService = new MoneyLentService(moneyLentRepo);

const moneyBorrowedRepo = new MoneyBorrowedRepository();
const moneyBorrowedService = new MoneyBorrowedService(moneyBorrowedRepo);

const expenseCategoryRepo = new ExpenseCategoryRepository();
const expenseCategoryService = new ExpenseCategoryService(expenseCategoryRepo);

export class PaymentController extends BaseController<any> {
  constructor() { super(paymentService); }
}

export class MoneyLentController extends BaseController<any> {
  constructor() { super(moneyLentService); }
  
  addRepayment = async (req: AuthRequest, res: Response) => {
    try {
      const { amount, date, notes } = req.body;
      const doc = await moneyLentService.addRepayment(req.params.id as string, amount, date, notes);
      return sendResponse({ res, message: 'Repayment added', data: doc });
    } catch (error: any) {
      return sendResponse({ res, status: 400, success: false, message: error.message });
    }
  }
}

export class MoneyBorrowedController extends BaseController<any> {
  constructor() { super(moneyBorrowedService); }
  
  addRepayment = async (req: AuthRequest, res: Response) => {
    try {
      const { amount, date, notes } = req.body;
      const doc = await moneyBorrowedService.addRepayment(req.params.id as string, amount, date, notes);
      return sendResponse({ res, message: 'Repayment added', data: doc });
    } catch (error: any) {
      return sendResponse({ res, status: 400, success: false, message: error.message });
    }
  }
}

export class ExpenseCategoryController extends BaseController<any> {
  constructor() { super(expenseCategoryService); }
}

export const getFinanceAnalytics = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const analytics = await paymentService.getDashboardAnalytics(userId);
    const pendingLoans = await moneyLentService.getPending(userId);
    const pendingBorrowings = await moneyBorrowedService.getPending(userId);
    
    return sendResponse({
      res,
      message: 'Analytics fetched',
      data: {
        ...analytics,
        pendingLoans,
        pendingBorrowings,
      }
    });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};

export const paymentController = new PaymentController();
export const moneyLentController = new MoneyLentController();
export const moneyBorrowedController = new MoneyBorrowedController();
export const expenseCategoryController = new ExpenseCategoryController();
