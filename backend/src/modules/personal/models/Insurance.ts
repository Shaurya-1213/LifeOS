import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IInsurance extends IBaseModel {
  ownerType: 'Person' | 'Vehicle' | 'Asset';
  ownerId: mongoose.Types.ObjectId;
  provider: string;
  policyNumber: string;
  type: string; // e.g., Health, Life, Dental, Auto
  expiryDate: Date;
  coverage: number; // e.g., Amount in USD
  nominee?: string;
  nomineeId?: mongoose.Types.ObjectId; // if the nominee is also a Person
  premium?: number;
  renewalReminder?: boolean;
  documents?: string[]; // URLs or file paths
  notes?: string;
}

const insuranceSchema = new Schema<IInsurance>({
  ownerType: { type: String, enum: ['Person', 'Vehicle', 'Asset'], required: true },
  ownerId: { type: Schema.Types.ObjectId, required: true, refPath: 'ownerType' },
  provider: { type: String, required: true },
  policyNumber: { type: String, required: true },
  type: { type: String, required: true, default: 'Health' },
  expiryDate: { type: Date, required: true },
  coverage: { type: Number, required: true },
  nominee: { type: String, required: false },
  nomineeId: { type: Schema.Types.ObjectId, ref: 'Person', required: false },
  premium: { type: Number, required: false },
  renewalReminder: { type: Boolean, default: false },
  documents: [{ type: String }],
  notes: { type: String, required: false }
});

applyBaseSchema(insuranceSchema);

export const Insurance = mongoose.model<IInsurance>('Insurance', insuranceSchema);
