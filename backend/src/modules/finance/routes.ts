import { Router } from 'express';
import { requireAuth } from '../../core/auth/auth';
import { validateRequest } from '../../middleware/validate';
import { upload, uploadToCloudinary } from '../../utils/upload';
import {
  paymentController,
  moneyLentController,
  moneyBorrowedController,
  expenseCategoryController,
  getFinanceAnalytics
} from './controllers/finance.controller';
import {
  createPaymentSchema, updatePaymentSchema,
  createLoanSchema, addRepaymentSchema,
  createExpenseCategorySchema
} from './validation/finance.schema';

import { FinanceSearchProvider } from './services/FinanceSearchProvider';
import { EntityRegistry } from '../../shared/services/EntityRegistry';

const router = Router();

const financeSearchProvider = new FinanceSearchProvider();
EntityRegistry.getInstance().registerSearchProvider('Finance', financeSearchProvider);

router.use(requireAuth);

router.get('/analytics', getFinanceAnalytics);
router.get('/summary', getFinanceAnalytics);

router.get('/categories', expenseCategoryController.getAll);
router.post('/categories', validateRequest(createExpenseCategorySchema), expenseCategoryController.create);
router.delete('/categories/:id', expenseCategoryController.delete);

router.get('/payments', paymentController.getAll);
router.get('/payments/:id', paymentController.getById);
router.post('/payments', 
  upload.single('receiptImage'), 
  uploadToCloudinary('lifeos/receipts'), 
  validateRequest(createPaymentSchema), 
  paymentController.create
);
router.put('/payments/:id', 
  upload.single('receiptImage'), 
  uploadToCloudinary('lifeos/receipts'), 
  validateRequest(updatePaymentSchema), 
  paymentController.update
);
router.delete('/payments/:id', paymentController.delete);

router.get('/lent', moneyLentController.getAll);
router.get('/lent/:id', moneyLentController.getById);
router.post('/lent', validateRequest(createLoanSchema), moneyLentController.create);
router.put('/lent/:id', validateRequest(createLoanSchema), moneyLentController.update);
router.delete('/lent/:id', moneyLentController.delete);
router.post('/lent/:id/repay', validateRequest(addRepaymentSchema), moneyLentController.addRepayment);

router.get('/borrowed', moneyBorrowedController.getAll);
router.get('/borrowed/:id', moneyBorrowedController.getById);
router.post('/borrowed', validateRequest(createLoanSchema), moneyBorrowedController.create);
router.put('/borrowed/:id', validateRequest(createLoanSchema), moneyBorrowedController.update);
router.delete('/borrowed/:id', moneyBorrowedController.delete);
router.post('/borrowed/:id/repay', validateRequest(addRepaymentSchema), moneyBorrowedController.addRepayment);

export default router;
