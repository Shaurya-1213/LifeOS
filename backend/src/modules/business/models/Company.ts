import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { CompanyStatus } from '../../../shared/constants/BusinessEnums';

export interface IBusinessAIMetadata {
  summary?: string;
  keywords?: string[];
  businessScore?: number;
  swot?: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  recommendations?: string[];
  competitors?: string[];
  feasibilityScore?: number;
  riskLevel?: string;
  marketPotential?: string;
}

const businessAIMetadataSchema = new Schema<IBusinessAIMetadata>({
  summary: { type: String, required: false },
  keywords: [{ type: String }],
  businessScore: { type: Number, required: false },
  swot: {
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    opportunities: [{ type: String }],
    threats: [{ type: String }]
  },
  recommendations: [{ type: String }],
  competitors: [{ type: String }],
  feasibilityScore: { type: Number, required: false },
  riskLevel: { type: String, required: false },
  marketPotential: { type: String, required: false }
}, { _id: false });

export interface ICompany extends IBaseModel {
  workspaceId?: string;
  name: string;
  legalName?: string;
  description?: string;
  industry?: string;
  website?: string;
  email?: string;
  phone?: string;
  logo?: string;
  address?: mongoose.Types.ObjectId;
  foundedDate?: Date;
  status: CompanyStatus;
  favorite: boolean;
  notes?: string;
  attachments?: mongoose.Types.ObjectId[];
  aiMetadata?: IBusinessAIMetadata;
  searchText?: string;
}

const companySchema = new Schema<ICompany>({
  workspaceId: { type: String, required: false },
  name: { type: String, required: true },
  legalName: { type: String, required: false },
  description: { type: String, required: false },
  industry: { type: String, required: false },
  website: { type: String, required: false },
  email: { type: String, required: false },
  phone: { type: String, required: false },
  logo: { type: String, required: false },
  address: { type: Schema.Types.ObjectId, ref: 'Place', required: false },
  foundedDate: { type: Date, required: false },
  status: { type: String, enum: Object.values(CompanyStatus), default: CompanyStatus.Planning },
  favorite: { type: Boolean, default: false },
  notes: { type: String, required: false },
  attachments: [{ type: Schema.Types.ObjectId, ref: 'Attachment' }],
  aiMetadata: { type: businessAIMetadataSchema, required: false },
  searchText: { type: String, required: false }
});

applyBaseSchema(companySchema);

companySchema.pre('save', function(next?: any) {
  const doc = this as any;
  const parts = [
    doc.name,
    doc.legalName,
    doc.description,
    doc.industry,
    doc.notes,
    ...(doc.aiMetadata?.keywords || [])
  ].filter(Boolean);
  
  doc.searchText = parts.join(' ').toLowerCase();
  if (typeof next === 'function') next();
});

businessAIMetadataSchema.index({ workspaceId: 1 });
businessAIMetadataSchema.index({ status: 1 });

export const Company = mongoose.model<ICompany>('Company', companySchema);
export { businessAIMetadataSchema };
