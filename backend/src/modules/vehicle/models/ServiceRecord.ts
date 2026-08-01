import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { ServiceCategory } from '../../../shared/constants/VehicleEnums';
import { IPartReplacement, partReplacementSchema } from './VehicleShared';

export interface IServiceRecord extends IBaseModel {
  vehicle: mongoose.Types.ObjectId;
  serviceDate: Date;
  serviceCenter?: mongoose.Types.ObjectId; // ref Place
  odometer: number;
  serviceType: ServiceCategory;
  description?: string;
  partsChanged?: IPartReplacement[];
  laborCost?: number;
  partsCost?: number;
  totalCost: number;
  invoiceAttachments?: string[];
  nextServiceDate?: mongoose.Types.ObjectId; // ref Reminder
  nextServiceOdometer?: number;
  notes?: string;
}

const serviceRecordSchema = new Schema<IServiceRecord>({
  vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  serviceDate: { type: Date, required: true },
  serviceCenter: { type: Schema.Types.ObjectId, ref: 'Place', required: false },
  odometer: { type: Number, required: true },
  serviceType: { type: String, enum: Object.values(ServiceCategory), required: true },
  description: { type: String, required: false },
  partsChanged: [partReplacementSchema],
  laborCost: { type: Number, required: false },
  partsCost: { type: Number, required: false },
  totalCost: { type: Number, required: true },
  invoiceAttachments: [{ type: String }],
  nextServiceDate: { type: Schema.Types.ObjectId, ref: 'Reminder', required: false },
  nextServiceOdometer: { type: Number, required: false },
  notes: { type: String, required: false }
});

applyBaseSchema(serviceRecordSchema);

export const ServiceRecord = mongoose.model<IServiceRecord>('ServiceRecord', serviceRecordSchema);
