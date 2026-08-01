import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IEmergencyContact extends IBaseModel {
  personId: mongoose.Types.ObjectId;
  contactName: string;
  phone: string;
  relationship: string;
  type: 'Primary' | 'Secondary' | 'Doctor' | 'Hospital' | 'Police' | 'Ambulance';
  priority: number;
}

const emergencyContactSchema = new Schema<IEmergencyContact>({
  personId: { type: Schema.Types.ObjectId, ref: 'Person', required: true },
  contactName: { type: String, required: true },
  phone: { type: String, required: true },
  relationship: { type: String, required: true },
  type: {
    type: String,
    enum: ['Primary', 'Secondary', 'Doctor', 'Hospital', 'Police', 'Ambulance'],
    required: true,
    default: 'Primary'
  },
  priority: { type: Number, required: true, default: 1 }
});

applyBaseSchema(emergencyContactSchema);

export const EmergencyContact = mongoose.model<IEmergencyContact>('EmergencyContact', emergencyContactSchema);
