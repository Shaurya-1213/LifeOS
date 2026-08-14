import mongoose, { Document, Schema } from 'mongoose';
import { ITrend, TrendDirection } from '../../../shared/interfaces/intelligence';

export interface ITrendDocument extends Document, Omit<ITrend, 'id'> {
  workspaceId: string;
}

const TrendSchema = new Schema<ITrendDocument>({
  workspaceId: { type: String, required: true, index: true },
  sourceDomain: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  metric: { type: String, required: true },
  currentValue: { type: Number, required: true },
  previousValue: { type: Number, required: true },
  change: { type: Number, required: true },
  changePercentage: { type: Number, required: true },
  direction: { type: String, enum: Object.values(TrendDirection), required: true },
  period: { type: String, enum: ['daily', 'weekly', 'monthly', 'yearly'], required: true },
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

TrendSchema.index({ workspaceId: 1, metric: 1, period: 1 }, { unique: true });

export const TrendModel = mongoose.model<ITrendDocument>('Trend', TrendSchema);
