import mongoose, { Document, Schema } from 'mongoose';
import { IRecommendation, RecommendationType } from '../../../shared/interfaces/intelligence';

export interface IRecommendationDocument extends Document, Omit<IRecommendation, 'id'> {
  workspaceId: string;
}

const RecommendationSchema = new Schema<IRecommendationDocument>({
  workspaceId: { type: String, required: true, index: true },
  sourceDomain: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, enum: Object.values(RecommendationType), required: true },
  priority: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], required: true },
  reason: { type: String, required: true },
  action: { type: String, required: true },
  isDismissed: { type: Boolean, default: false },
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

RecommendationSchema.index({ workspaceId: 1, title: 1 }, { unique: true });

export const RecommendationModel = mongoose.model<IRecommendationDocument>('Recommendation', RecommendationSchema);
