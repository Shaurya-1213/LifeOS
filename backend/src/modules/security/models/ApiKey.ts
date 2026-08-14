import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IApiKey extends IBaseModel {
  name: string;
  userId: string;
  workspaceId?: string;
  type: string;
  hashedSecret: string;
  prefix: string;
  expiresAt?: Date;
  lastUsedAt?: Date;
  isRevoked: boolean;
  permissions?: string[];
}

const ApiKeySchema = new Schema<IApiKey>({
  name: { type: String, required: true },
  userId: { type: String, required: true, index: true },
  workspaceId: { type: String, index: true },
  type: { type: String, required: true },
  hashedSecret: { type: String, required: true },
  prefix: { type: String, required: true },
  expiresAt: { type: Date },
  lastUsedAt: { type: Date },
  isRevoked: { type: Boolean, default: false },
  permissions: [{ type: String }]
}, { timestamps: true });

applyBaseSchema(ApiKeySchema);
ApiKeySchema.index({ workspaceId: 1 });
ApiKeySchema.index({ userId: 1 });

export const ApiKeyModel = mongoose.model<IApiKey>('ApiKey', ApiKeySchema);
