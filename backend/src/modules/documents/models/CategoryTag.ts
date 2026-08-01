import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IDocumentCategory extends IBaseModel {
  name: string;
  color: string;
  icon?: string;
  isSystem?: boolean; // indicates if it's a seeded default
}

const documentCategorySchema = new Schema<IDocumentCategory>({
  name: { type: String, required: true, unique: true },
  color: { type: String, required: true },
  icon: { type: String, required: false },
  isSystem: { type: Boolean, default: false }
});

applyBaseSchema(documentCategorySchema);

export const DocumentCategory = mongoose.model<IDocumentCategory>('DocumentCategory', documentCategorySchema);

export interface IDocumentTag extends IBaseModel {
  name: string;
  color: string;
}

const documentTagSchema = new Schema<IDocumentTag>({
  name: { type: String, required: true, unique: true },
  color: { type: String, required: true }
});

applyBaseSchema(documentTagSchema);

export const DocumentTag = mongoose.model<IDocumentTag>('DocumentTag', documentTagSchema);
