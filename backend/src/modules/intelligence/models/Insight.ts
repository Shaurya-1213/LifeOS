import mongoose, { Document, Schema } from 'mongoose';
import { IInsight, InsightType, InsightCategory, InsightSeverity, IntelligenceStatus } from '../../../shared/interfaces/intelligence';

export interface IInsightDocument extends Document, IInsight {
  workspaceId: string;
}

const InsightSchema = new Schema<IInsightDocument>({
  id: { type: String },
  workspaceId: { type: String, required: true, index: true },
  sourceDomain: { type: String, required: true },
  type: { type: String, enum: Object.values(InsightType), required: true },
  category: { type: String, enum: Object.values(InsightCategory), required: true },
  severity: { type: String, enum: Object.values(InsightSeverity), required: true },
  priority: { type: Number, default: 3, min: 1, max: 5 },
  title: { type: String, required: true },
  description: { type: String, required: true },
  explanation: { type: String, default: '' },
  action: { type: String },
  deepLink: { type: Schema.Types.Mixed },
  expiresAt: { type: Date },
  status: { type: String, enum: ['ACTIVE', 'DISMISSED', 'COMPLETED', 'EXPIRED', 'SNOOZED'], default: 'ACTIVE' },
  importance: { type: Number, required: true, min: 0, max: 1 },
  confidence: { type: Number, required: true, min: 0, max: 1 },
  validUntil: { type: Date },
  relatedEntities: [{
    entityId: { type: String, required: true },
    entityType: { type: String, required: true }
  }],
  navigationMetadata: { type: Schema.Types.Mixed },
  metadata: { type: Schema.Types.Mixed },
  isDismissed: { type: Boolean, default: false }
}, { timestamps: true });

InsightSchema.index({ workspaceId: 1, sourceDomain: 1, type: 1, title: 1 }, { unique: true });
InsightSchema.index({ workspaceId: 1, status: 1, priority: -1 });

export const InsightModel = mongoose.model<IInsightDocument>('Insight', InsightSchema);
