import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { ProjectStatus, ProjectPriority } from '../../../shared/constants/BusinessEnums';
import { IBusinessAIMetadata, businessAIMetadataSchema } from './Company';

export interface IProject extends IBaseModel {
  workspaceId?: string;
  company: mongoose.Types.ObjectId; // ref Company
  name: string;
  description?: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  startDate?: Date;
  targetDate?: Date;
  completedDate?: Date;
  budget?: number;
  actualCost?: number;
  teamMembers?: mongoose.Types.ObjectId[]; // ref Person
  documents?: mongoose.Types.ObjectId[]; // ref Document
  attachments?: mongoose.Types.ObjectId[]; // ref Attachment
  notes?: string;
  favorite: boolean;
  aiMetadata?: IBusinessAIMetadata;
  searchText?: string;
}

const projectSchema = new Schema<IProject>({
  workspaceId: { type: String, required: false },
  company: { type: Schema.Types.ObjectId, ref: 'Company', required: true },
  name: { type: String, required: true },
  description: { type: String, required: false },
  status: { type: String, enum: Object.values(ProjectStatus), default: ProjectStatus.Planning },
  priority: { type: String, enum: Object.values(ProjectPriority), default: ProjectPriority.Medium },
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

projectSchema.pre('save', function(next: any) {
  const doc = this as any;
  const parts = [
    doc.name,
    doc.description,
    doc.notes,
    ...(doc.aiMetadata?.keywords || [])
  ].filter(Boolean);
  
  doc.searchText = parts.join(' ').toLowerCase();
  next();
});

projectSchema.index({ workspaceId: 1 });
projectSchema.index({ status: 1 });

export const Project = mongoose.model<IProject>('Project', projectSchema);
