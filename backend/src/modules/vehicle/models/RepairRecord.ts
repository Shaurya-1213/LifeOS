import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { IPartReplacement, partReplacementSchema } from './VehicleShared';

export interface IRepairRecord extends IBaseModel {
  vehicle: mongoose.Types.ObjectId;
  repairDate: Date;
  repairCenter?: mongoose.Types.ObjectId; // ref Place
  description: string;
  partsChanged?: IPartReplacement[];
  cost: number;
  attachments?: string[];
  underWarranty: boolean;
  notes?: string;
}

const repairRecordSchema = new Schema<IRepairRecord>({
  vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  repairDate: { type: Date, required: true },
  repairCenter: { type: Schema.Types.ObjectId, ref: 'Place', required: false },
  description: { type: String, required: true },
  partsChanged: [partReplacementSchema],
  cost: { type: Number, required: true },
  attachments: [{ type: String }],
  underWarranty: { type: Boolean, default: false },
  notes: { type: String, required: false }
});

applyBaseSchema(repairRecordSchema);

export const RepairRecord = mongoose.model<IRepairRecord>('RepairRecord', repairRecordSchema);
