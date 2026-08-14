import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { RoleType } from '../../../shared/constants/SecurityEnums';

export interface IRole extends IBaseModel {
  name: string;
  description?: string;
  type: RoleType;
  workspaceId?: string;
  permissions: string[];
}

const RoleSchema = new Schema<IRole>({
  name: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: Object.values(RoleType), required: true },
  workspaceId: { type: String, index: true },
  permissions: [{ type: String }]
}, { timestamps: true });

// A unique index on name and workspaceId
RoleSchema.index({ name: 1, workspaceId: 1 }, { unique: true });

applyBaseSchema(RoleSchema);
export const RoleModel = mongoose.model<IRole>('Role', RoleSchema);
