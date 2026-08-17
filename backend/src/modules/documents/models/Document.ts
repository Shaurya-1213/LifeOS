import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { DocumentType } from '../../../shared/constants/DocumentEnums';
import { OwnerType, SecurityLevel } from '../../../shared/constants/SharedEnums';

export interface IOCRMetadata {
  rawText: string;
  detectedFields?: Record<string, any>;
  confidence?: number;
  language?: string;
  processedDate?: Date;
}

const ocrMetadataSchema = new Schema<IOCRMetadata>({
  rawText: { type: String, required: true },
  detectedFields: { type: Schema.Types.Mixed, required: false },
  confidence: { type: Number, required: false },
  language: { type: String, required: false },
  processedDate: { type: Date, required: false }
}, { _id: false });

export interface IDocument extends IBaseModel {
  title: string;
  documentType: DocumentType;
  category: mongoose.Types.ObjectId; // ref DocumentCategory
  ownerType: OwnerType;
  ownerId: mongoose.Types.ObjectId;
  securityLevel: SecurityLevel;
  documentNumber?: string;
  issueDate?: Date;
  expiryDate?: mongoose.Types.ObjectId; // ref Reminder
  issuingAuthority?: string;
  attachments?: mongoose.Types.ObjectId[]; // ref Attachment
  thumbnail?: string;
  favorite: boolean;
  tags?: mongoose.Types.ObjectId[]; // ref DocumentTag
  linkedDocuments?: mongoose.Types.ObjectId[]; // ref Document
  notes?: string;
  aiMetadata?: {
    summary: string | null;
    keywords: string[] | null;
    documentTypePrediction: string | null;
    ocrMetadata: IOCRMetadata | null;
    importance: number | null;
    categorySuggestion: string | null;
  };
  searchText?: string;
}

const documentSchema = new Schema<IDocument>({
  title: { type: String, required: true },
  documentType: { type: String, enum: Object.values(DocumentType), required: true },
  category: { type: Schema.Types.ObjectId, ref: 'DocumentCategory', required: true },
  ownerType: { type: String, enum: Object.values(OwnerType), required: true },
  ownerId: { type: Schema.Types.ObjectId, required: true, refPath: 'ownerType' },
  securityLevel: { type: String, enum: Object.values(SecurityLevel), default: SecurityLevel.Private },
  documentNumber: { type: String, required: false },
  issueDate: { type: Date, required: false },
  expiryDate: { type: Schema.Types.ObjectId, ref: 'Reminder', required: false },
  issuingAuthority: { type: String, required: false },
  attachments: [{ type: Schema.Types.ObjectId, ref: 'Attachment' }],
  thumbnail: { type: String, required: false },
  favorite: { type: Boolean, default: false },
  tags: [{ type: Schema.Types.ObjectId, ref: 'DocumentTag' }],
  linkedDocuments: [{ type: Schema.Types.ObjectId, ref: 'Document' }],
  notes: { type: String, required: false },
  aiMetadata: {
    summary: { type: String, default: null },
    keywords: { type: [String], default: null },
    documentTypePrediction: { type: String, default: null },
    ocrMetadata: { type: ocrMetadataSchema, default: null },
    importance: { type: Number, default: null },
    categorySuggestion: { type: String, default: null }
  },
  searchText: { type: String, required: false }
});

applyBaseSchema(documentSchema);

documentSchema.pre('save', function(next?: any) {
  const doc = this as any;
  const parts = [
    doc.title,
    doc.documentNumber,
    doc.notes,
    doc.aiMetadata?.ocrMetadata?.rawText
  ].filter(Boolean);
  
  doc.searchText = parts.join(' ').toLowerCase();
  if (typeof next === 'function') next();
});

export const DocumentModel = mongoose.model<IDocument>('Document', documentSchema);
