import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IPlatform extends IBaseModel {
  workspaceId?: string;
  name: string;
  logo?: string;
  color?: string;
  type?: string;
}

const platformSchema = new Schema<IPlatform>({
  workspaceId: { type: String, required: false },
  name: { type: String, required: true },
  logo: { type: String, required: false },
  color: { type: String, required: false },
  type: { type: String, required: false }
});

applyBaseSchema(platformSchema);

platformSchema.index({ workspaceId: 1 });

export const Platform = mongoose.model<IPlatform>('Platform', platformSchema);
