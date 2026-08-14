import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IChallan extends IBaseModel {
  vehicle: mongoose.Types.ObjectId;
  challanNumber: string;
  date: Date;
  location?: mongoose.Types.ObjectId; // ref Place
  reason: string;
  amount: number;
  status: 'Pending' | 'Paid' | 'Disputed';
  attachments?: string[];
}

const challanSchema = new Schema<IChallan>({
  vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  challanNumber: { type: String, required: true },
  date: { type: Date, required: true },
  location: { type: Schema.Types.ObjectId, ref: 'Place', required: false },
  reason: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['Pending', 'Paid', 'Disputed'], default: 'Pending' },
  attachments: [{ type: String }]
});

applyBaseSchema(challanSchema);

challanSchema.index({ status: 1 });

export const Challan = mongoose.model<IChallan>('Challan', challanSchema);
