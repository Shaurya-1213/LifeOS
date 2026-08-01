import { Schema, model } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IRepayment {
  amount: number;
  date: Date;
  notes?: string;
}

export interface IMoneyLent extends IBaseModel {
  person: string;
  totalAmount: number;
  paidAmount: number;
  date: Date;
  dueDate?: Date;
  status: 'pending' | 'completed';
  notes?: string;
  userId: string;
  history: IRepayment[];
}

const repaymentSchema = new Schema<IRepayment>({
  amount: { type: Number, required: true },
  date: { type: Date, required: true },
  notes: { type: String, required: false },
});

const moneyLentSchema = new Schema<IMoneyLent>({
  person: { type: String, required: true },
  totalAmount: { type: Number, required: true },
  paidAmount: { type: Number, default: 0 },
  date: { type: Date, required: true },
  dueDate: { type: Date, required: false },
  status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  notes: { type: String, required: false },
  userId: { type: String, required: true, index: true },
  history: { type: [repaymentSchema], default: [] },
});

applyBaseSchema(moneyLentSchema);

moneyLentSchema.virtual('remainingAmount').get(function() {
  return this.totalAmount - this.paidAmount;
});
moneyLentSchema.set('toJSON', { virtuals: true });
moneyLentSchema.set('toObject', { virtuals: true });

export const MoneyLent = model<IMoneyLent>('MoneyLent', moneyLentSchema);
