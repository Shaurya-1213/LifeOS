import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IDoctor extends IBaseModel {
  name: string;
  specialization: string;
  phone?: string;
  email?: string;
  clinicAddress?: string;
  hospitalId?: mongoose.Types.ObjectId;
  notes?: string;
}

const doctorSchema = new Schema<IDoctor>({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  phone: { type: String, required: false },
  email: { type: String, required: false },
  clinicAddress: { type: String, required: false },
  hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital', required: false },
  notes: { type: String, required: false }
});

applyBaseSchema(doctorSchema);

export const Doctor = mongoose.model<IDoctor>('Doctor', doctorSchema);
