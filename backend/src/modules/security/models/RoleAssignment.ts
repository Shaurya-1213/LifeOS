import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IRoleAssignment extends IBaseModel {
  userId: string;
  roleId: string;
  workspaceId?: string;
}

const RoleAssignmentSchema = new Schema<IRoleAssignment>({
  userId: { type: String, required: true, index: true },
  roleId: { type: String, required: true, index: true },
  workspaceId: { type: String, index: true }
}, { timestamps: true });

RoleAssignmentSchema.index({ userId: 1, roleId: 1, workspaceId: 1 }, { unique: true });

applyBaseSchema(RoleAssignmentSchema);
export const RoleAssignmentModel = mongoose.model<IRoleAssignment>('RoleAssignment', RoleAssignmentSchema);
