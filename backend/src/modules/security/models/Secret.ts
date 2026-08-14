import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface ISecret extends IBaseModel {
  name: string;
  type: string;
  encryptedData: string;
  metadata?: any;
}

const SecretSchema = new Schema<ISecret>({
  name: { type: String, required: true, unique: true },
  type: { type: String, required: true },
  encryptedData: { type: String, required: true },
  metadata: { type: Schema.Types.Mixed }
}, { timestamps: true });

applyBaseSchema(SecretSchema);
export const SecretModel = mongoose.model<ISecret>('Secret', SecretSchema);
