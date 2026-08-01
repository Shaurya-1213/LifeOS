import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IHospital extends IBaseModel {
  name: string;
  address: string;
  emergencyPhone?: string;
  generalPhone?: string;
  website?: string;
  notes?: string;
}

const hospitalSchema = new Schema<IHospital>({
  name: { type: String, required: true },
  address: { type: String, required: true },
  emergencyPhone: { type: String, required: false },
  generalPhone: { type: String, required: false },
  website: { type: String, required: false },
  notes: { type: String, required: false }
});

applyBaseSchema(hospitalSchema);

export const Hospital = mongoose.model<IHospital>('Hospital', hospitalSchema);
