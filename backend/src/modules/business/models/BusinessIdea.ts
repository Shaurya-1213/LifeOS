import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { IdeaStage } from '../../../shared/constants/BusinessEnums';
import { businessAIMetadataSchema, IBusinessAIMetadata } from './Company';

export interface IBusinessIdea extends IBaseModel {
  workspaceId?: string;
  title: string;
  description?: string;
  category?: string;
  status: IdeaStage;
  estimatedTimeline?: string;
  problemStatement?: string;
  solution?: string;
  targetAudience?: string;
  marketSize?: string;
  competitors?: string[];
  USP?: string;
  attachments?: mongoose.Types.ObjectId[];
  documents?: mongoose.Types.ObjectId[];
  estimatedBudget?: number;
  notes?: string;
  favorite: boolean;
  aiMetadata?: IBusinessAIMetadata;
  searchText?: string;
}

const businessIdeaSchema = new Schema<IBusinessIdea>({
  workspaceId: { type: String, required: false },
  title: { type: String, required: true },
  description: { type: String, required: false },
  category: { type: String, required: false },
  status: { type: String, enum: Object.values(IdeaStage), default: IdeaStage.Concept },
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

businessIdeaSchema.pre('save', function(next?: any) {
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
  if (typeof next === 'function') next();
});

businessIdeaSchema.index({ workspaceId: 1 });
businessIdeaSchema.index({ status: 1 });

export const BusinessIdea = mongoose.model<IBusinessIdea>('BusinessIdea', businessIdeaSchema);
