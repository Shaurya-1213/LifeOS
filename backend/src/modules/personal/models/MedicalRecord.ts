import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IMedicine {
  name: string;
  dosage: string;
  frequency: string;
  startDate?: Date;
  endDate?: Date;
  prescribedBy?: mongoose.Types.ObjectId;
  reminder?: boolean;
}

export interface IMedicalRecord extends IBaseModel {
  personId: mongoose.Types.ObjectId;
  height?: number; // in cm
  weight?: number; // in kg
  allergies?: string[];
  chronicDiseases?: string[];
  currentMedicines?: IMedicine[];
  vaccinations?: { name: string; date: Date; nextDueDate?: Date }[];
  surgeries?: { name: string; date: Date; hospitalId?: mongoose.Types.ObjectId; notes?: string }[];
  doctorId?: mongoose.Types.ObjectId;
  hospitalId?: mongoose.Types.ObjectId;
  insuranceId?: mongoose.Types.ObjectId;
  attachments?: string[];
  nextAppointment?: Date;
  reminders?: boolean;
  notes?: string;
}

const medicineSchema = new Schema<IMedicine>({
  name: { type: String, required: true },
  dosage: { type: String, required: true },
  frequency: { type: String, required: true },
  startDate: { type: Date, required: false },
  endDate: { type: Date, required: false },
  prescribedBy: { type: Schema.Types.ObjectId, ref: 'Doctor', required: false },
  reminder: { type: Boolean, default: false }
}, { _id: true });

const medicalRecordSchema = new Schema<IMedicalRecord>({
  personId: { type: Schema.Types.ObjectId, ref: 'Person', required: true },
  height: { type: Number, required: false },
  weight: { type: Number, required: false },
  allergies: [{ type: String }],
  chronicDiseases: [{ type: String }],
  currentMedicines: [medicineSchema],
  vaccinations: [{
    name: { type: String, required: true },
    date: { type: Date, required: true },
    nextDueDate: { type: Date, required: false }
  }],
  surgeries: [{
    name: { type: String, required: true },
    date: { type: Date, required: true },
    hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital', required: false },
    notes: { type: String, required: false }
  }],
  doctorId: { type: Schema.Types.ObjectId, ref: 'Doctor', required: false },
  hospitalId: { type: Schema.Types.ObjectId, ref: 'Hospital', required: false },
  insuranceId: { type: Schema.Types.ObjectId, ref: 'Insurance', required: false },
  attachments: [{ type: String }],
  nextAppointment: { type: Date, required: false },
  reminders: { type: Boolean, default: false },
  notes: { type: String, required: false }
});

applyBaseSchema(medicalRecordSchema);

export const MedicalRecord = mongoose.model<IMedicalRecord>('MedicalRecord', medicalRecordSchema);
