import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IFileMetadata {
  mimeType: string;
  fileSize: number;
  checksum?: string;
  pageCount?: number;
  imageDimensions?: { width: number, height: number };
  uploadSource?: string;
}

const fileMetadataSchema = new Schema<IFileMetadata>({
  mimeType: { type: String, required: true },
  fileSize: { type: Number, required: true },
  checksum: { type: String, required: false },
  pageCount: { type: Number, required: false },
  imageDimensions: {
    width: { type: Number, required: false },
    height: { type: Number, required: false }
  },
  uploadSource: { type: String, required: false }
}, { _id: false });

export interface IDocumentVersion extends IBaseModel {
  document: mongoose.Types.ObjectId; // ref Document
  versionNumber: number;
  attachment: mongoose.Types.ObjectId; // ref Attachment
  fileMetadata: IFileMetadata;
  uploadedDate: Date;
  uploadedBy: mongoose.Types.ObjectId; // ref Person or User
  changeSummary?: string;
  active: boolean; // Indicates if this is the current active version
}

const documentVersionSchema = new Schema<IDocumentVersion>({
  document: { type: Schema.Types.ObjectId, ref: 'Document', required: true },
  versionNumber: { type: Number, required: true },
  attachment: { type: Schema.Types.ObjectId, ref: 'Attachment', required: true },
  fileMetadata: { type: fileMetadataSchema, required: true },
  uploadedDate: { type: Date, required: true, default: Date.now },
  uploadedBy: { type: Schema.Types.ObjectId, ref: 'Person', required: true },
  changeSummary: { type: String, required: false },
  active: { type: Boolean, default: true }
});

applyBaseSchema(documentVersionSchema);

// Middleware to ensure only one active version per document could be added here, 
// but it's typically handled in the service layer during version creation.

export const DocumentVersion = mongoose.model<IDocumentVersion>('DocumentVersion', documentVersionSchema);
