import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface ISecurityPolicy extends IBaseModel {
  name: string;
  workspaceId?: string | null;
  isActive: boolean;
  rules: any;
}

const SecurityPolicySchema = new Schema<ISecurityPolicy>({
  name: { type: String, required: true },
  workspaceId: { type: String, index: true },
  isActive: { type: Boolean, default: true },
  rules: { type: Schema.Types.Mixed, required: true }
}, { timestamps: true });

applyBaseSchema(SecurityPolicySchema);
SecurityPolicySchema.index({ workspaceId: 1 });

export const SecurityPolicyModel = mongoose.model<ISecurityPolicy>('SecurityPolicy', SecurityPolicySchema);
