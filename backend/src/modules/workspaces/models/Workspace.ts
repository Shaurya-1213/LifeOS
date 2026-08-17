import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IWorkspace extends IBaseModel {
  name: string;
  description?: string;
  type?: string;
  ownerId: string;
}

const WorkspaceSchema = new Schema<IWorkspace>({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, trim: true, maxlength: 500 },
  type: { type: String, default: 'Shared' },
  ownerId: { type: String, required: true, index: true },
}, { timestamps: true });

WorkspaceSchema.index({ name: 1, ownerId: 1 });

applyBaseSchema(WorkspaceSchema);

export const WorkspaceModel = mongoose.model<IWorkspace>('Workspace', WorkspaceSchema);
