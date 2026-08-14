import mongoose, { Document, Schema } from 'mongoose';
import { IPattern, PatternType } from '../../../shared/interfaces/intelligence';

export interface IPatternDocument extends Document, Omit<IPattern, 'id'> {
  workspaceId: string;
}

const PatternSchema = new Schema<IPatternDocument>({
  workspaceId: { type: String, required: true, index: true },
  sourceDomain: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, enum: Object.values(PatternType), required: true },
  frequencyScore: { type: Number },
  correlationScore: { type: Number },
  importance: { type: Number, required: true, min: 0, max: 1 },
  confidence: { type: Number, required: true, min: 0, max: 1 },
  validUntil: { type: Date },
  relatedEntities: [{
    entityId: { type: String, required: true },
    entityType: { type: String, required: true }
  }],
  navigationMetadata: { type: Schema.Types.Mixed },
  metadata: { type: Schema.Types.Mixed }
}, { timestamps: true });

PatternSchema.index({ workspaceId: 1, sourceDomain: 1, title: 1 }, { unique: true });

export const PatternModel = mongoose.model<IPatternDocument>('Pattern', PatternSchema);
