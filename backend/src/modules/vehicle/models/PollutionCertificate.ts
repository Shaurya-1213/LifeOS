import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IPollutionCertificate extends IBaseModel {
  vehicle: mongoose.Types.ObjectId;
  certificateNumber: string;
  issueDate: Date;
  expiryDate: mongoose.Types.ObjectId; // ref Reminder
  issuingCenter?: mongoose.Types.ObjectId; // ref Place
  attachments?: string[];
}

const pollutionCertificateSchema = new Schema<IPollutionCertificate>({
  vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  certificateNumber: { type: String, required: true },
  issueDate: { type: Date, required: true },
  expiryDate: { type: Schema.Types.ObjectId, ref: 'Reminder', required: true },
  issuingCenter: { type: Schema.Types.ObjectId, ref: 'Place', required: false },
  attachments: [{ type: String }]
});

applyBaseSchema(pollutionCertificateSchema);

export const PollutionCertificate = mongoose.model<IPollutionCertificate>('PollutionCertificate', pollutionCertificateSchema);
