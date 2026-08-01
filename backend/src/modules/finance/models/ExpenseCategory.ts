import { Schema, model } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IExpenseCategory extends IBaseModel {
  name: string;
  color: string;
  icon: string;
  userId: string;
}

const expenseCategorySchema = new Schema<IExpenseCategory>({
  name: { type: String, required: true },
  color: { type: String, required: true },
  icon: { type: String, required: true },
  userId: { type: String, required: true, index: true },
});

applyBaseSchema(expenseCategorySchema);

export const ExpenseCategory = model<IExpenseCategory>('ExpenseCategory', expenseCategorySchema);
