import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { IdeaStage, ProjectPriority } from '../../../shared/constants/BusinessEnums';
import { IBusinessAIMetadata, businessAIMetadataSchema } from './Company';

export interface IBusinessIdea extends IBaseModel {
  workspaceId?: string;
  title: string;
  description: string;
  category?: string;
  stage: IdeaStage;
  priority: ProjectPriority;
  relatedProject?: mongoose.Types.ObjectId; // ref Project
  estimatedRevenue?: number;
  estimatedTimeline?: string;
  problemStatement?: string;
  solution?: string;
  targetAudience?: string;
  marketSize?: string;
  competitors?: string[];
  USP?: string;
  attachments?: mongoose.Types.ObjectId[]; // ref Attachment
  documents?: mongoose.Types.ObjectId[]; // ref Document
  estimatedBudget?: number;
  notes?: string;
  favorite: boolean;
  aiMetadata?: IBusinessAIMetadata;
  searchText?: string;
}

const businessIdeaSchema = new Schema<IBusinessIdea>({
  workspaceId: { type: String, required: false },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: false },
  stage: { type: String, enum: Object.values(IdeaStage), default: IdeaStage.Concept },
  priority: { type: String, enum: Object.values(ProjectPriority), default: ProjectPriority.Medium },
  relatedProject: { type: Schema.Types.ObjectId, ref: 'Project', required: false },
  estimatedRevenue: { type: Number, required: false },
  estimatedTimeline: { type: String, required: false },
  problemStatement: { type: String, required: false },
  solution: { type: String, required: false },
  targetAudience: { type: String, required: false },
  marketSize: { type: String, required: false },
  competitors: [{ type: String }],
  USP: { type: String, required: false },
  attachments: [{ type: Schema.Types.ObjectId, ref: 'Attachment' }],
  documents: [{ type: Schema.Types.ObjectId, ref: 'Document' }],
  estimatedBudget: { type: Number, required: false },
  notes: { type: String, required: false },
  favorite: { type: Boolean, default: false },
  aiMetadata: { type: businessAIMetadataSchema, required: false },
  searchText: { type: String, required: false }
});

applyBaseSchema(businessIdeaSchema);

businessIdeaSchema.pre('save', function(next: any) {
  const doc = this as any;
  const parts = [
    doc.title,
    doc.description,
    doc.category,
    doc.problemStatement,
    doc.solution,
    doc.USP,
    doc.notes,
    ...(doc.aiMetadata?.keywords || [])
  ].filter(Boolean);
  
  doc.searchText = parts.join(' ').toLowerCase();
  next();
});

businessIdeaSchema.index({ workspaceId: 1 });

export const BusinessIdea = mongoose.model<IBusinessIdea>('BusinessIdea', businessIdeaSchema);
