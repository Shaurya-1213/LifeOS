import mongoose, { Document, Schema } from 'mongoose';

export interface IIntelligenceSnapshot extends Document {
  workspaceId: string;
  timestamp: Date;
  insightIds: mongoose.Types.ObjectId[];
  trendIds: mongoose.Types.ObjectId[];
  patternIds: mongoose.Types.ObjectId[];
  recommendationIds: mongoose.Types.ObjectId[];
  anomalyIds: mongoose.Types.ObjectId[];
  executionTime: number;
}

const IntelligenceSnapshotSchema = new Schema<IIntelligenceSnapshot>({
  workspaceId: { type: String, required: true, index: true },
  timestamp: { type: Date, required: true, default: Date.now },
  insightIds: [{ type: Schema.Types.ObjectId, ref: 'Insight' }],
  trendIds: [{ type: Schema.Types.ObjectId, ref: 'Trend' }],
  patternIds: [{ type: Schema.Types.ObjectId, ref: 'Pattern' }],
  recommendationIds: [{ type: Schema.Types.ObjectId, ref: 'Recommendation' }],
  anomalyIds: [{ type: Schema.Types.ObjectId, ref: 'Anomaly' }],
  executionTime: { type: Number }
});

IntelligenceSnapshotSchema.index({ workspaceId: 1, timestamp: -1 });

export const IntelligenceSnapshotModel = mongoose.model<IIntelligenceSnapshot>('IntelligenceSnapshot', IntelligenceSnapshotSchema);
