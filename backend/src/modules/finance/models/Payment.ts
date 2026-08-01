import { Schema, model } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IPayment extends IBaseModel {
  amount: number;
  category: string;
  paymentMethod: string;
  reason: string;
  date: Date;
  notes?: string;
  receiptImage?: string;
  userId: string;
}

const paymentSchema = new Schema<IPayment>({
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  paymentMethod: { type: String, required: true },
  reason: { type: String, required: true },
  date: { type: Date, required: true },
  notes: { type: String, required: false },
  receiptImage: { type: String, required: false },
  userId: { type: String, required: true, index: true },
});

applyBaseSchema(paymentSchema);

export const Payment = model<IPayment>('Payment', paymentSchema);
