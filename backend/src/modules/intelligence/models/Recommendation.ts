import mongoose, { Document, Schema } from 'mongoose';
import { IRecommendation, RecommendationType, IntelligenceStatus } from '../../../shared/interfaces/intelligence';

export interface IRecommendationDocument extends Document, IRecommendation {
  workspaceId: string;
}

const RecommendationSchema = new Schema<IRecommendationDocument>({
  id: { type: String },
  workspaceId: { type: String, required: true, index: true },
  sourceDomain: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  explanation: { type: String, default: '' },
  type: { type: String, enum: Object.values(RecommendationType), required: true },
  priority: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], default: 'MEDIUM' },
  priorityLevel: { type: Number, default: 3, min: 1, max: 5 },
  reason: { type: String, required: true },
  action: { type: String, required: true },
  deepLink: { type: Schema.Types.Mixed },
  expiresAt: { type: Date },
  status: { type: String, enum: ['ACTIVE', 'VIEWED', 'ACCEPTED', 'COMPLETED', 'DISMISSED', 'SNOOZED', 'IGNORED', 'EXPIRED'], default: 'ACTIVE' },
  isDismissed: { type: Boolean, default: false },
  importance: { type: Number, required: true, min: 0, max: 1 },
  confidence: { type: Number, required: true, min: 0, max: 1 },
  rankingScore: { type: Number, default: 0 },
  dismissCount: { type: Number, default: 0 },
  acceptCount: { type: Number, default: 0 },
  ignoreCount: { type: Number, default: 0 },
  lastInteractedAt: { type: Date },
  validUntil: { type: Date },
  relatedEntities: [{
    entityId: { type: String, required: true },
    entityType: { type: String, required: true }
  }],
  navigationMetadata: { type: Schema.Types.Mixed },
  metadata: { type: Schema.Types.Mixed }
}, { timestamps: true });

RecommendationSchema.index({ workspaceId: 1, title: 1 }, { unique: true });
RecommendationSchema.index({ workspaceId: 1, status: 1, priorityLevel: -1 });

export const RecommendationModel = mongoose.model<IRecommendationDocument>('Recommendation', RecommendationSchema);
