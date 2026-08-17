import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { ProjectStatus } from '../../../shared/constants/BusinessEnums';
import { businessAIMetadataSchema, IBusinessAIMetadata } from './Company';

export interface IProject extends IBaseModel {
  workspaceId?: string;
  name: string;
  description?: string;
  companyId?: mongoose.Types.ObjectId;
  status: ProjectStatus;
  startDate?: Date;
  targetDate?: Date;
  completedDate?: Date;
  budget?: number;
  actualCost?: number;
  teamMembers?: mongoose.Types.ObjectId[];
  documents?: mongoose.Types.ObjectId[];
  attachments?: mongoose.Types.ObjectId[];
  notes?: string;
  favorite: boolean;
  aiMetadata?: IBusinessAIMetadata;
  searchText?: string;
}

const projectSchema = new Schema<IProject>({
  workspaceId: { type: String, required: false },
  name: { type: String, required: true },
  description: { type: String, required: false },
  companyId: { type: Schema.Types.ObjectId, ref: 'Company', required: false },
  status: { type: String, enum: Object.values(ProjectStatus), default: ProjectStatus.Planning },
  startDate: { type: Date, required: false },
  targetDate: { type: Date, required: false },
  completedDate: { type: Date, required: false },
  budget: { type: Number, required: false },
  actualCost: { type: Number, required: false },
  teamMembers: [{ type: Schema.Types.ObjectId, ref: 'Person' }],
  documents: [{ type: Schema.Types.ObjectId, ref: 'Document' }],
  attachments: [{ type: Schema.Types.ObjectId, ref: 'Attachment' }],
  notes: { type: String, required: false },
  favorite: { type: Boolean, default: false },
  aiMetadata: { type: businessAIMetadataSchema, required: false },
  searchText: { type: String, required: false }
});

applyBaseSchema(projectSchema);

projectSchema.pre('save', function(next?: any) {
  const doc = this as any;
  const parts = [
    doc.name,
    doc.description,
    doc.notes,
    ...(doc.aiMetadata?.keywords || [])
  ].filter(Boolean);
  
  doc.searchText = parts.join(' ').toLowerCase();
  if (typeof next === 'function') next();
});

projectSchema.index({ workspaceId: 1 });
projectSchema.index({ status: 1 });

export const Project = mongoose.model<IProject>('Project', projectSchema);
