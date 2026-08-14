import mongoose, { Document, Schema } from 'mongoose';
import { IAnomaly, AnomalyType } from '../../../shared/interfaces/intelligence';

export interface IAnomalyDocument extends Document, Omit<IAnomaly, 'id'> {
  workspaceId: string;
}

const AnomalySchema = new Schema<IAnomalyDocument>({
  workspaceId: { type: String, required: true, index: true },
  sourceDomain: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, enum: Object.values(AnomalyType), required: true },
  severity: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], required: true },
  expectedValue: { type: Number },
  actualValue: { type: Number },
  deviation: { type: Number },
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

AnomalySchema.index({ workspaceId: 1, title: 1 }, { unique: true });

export const AnomalyModel = mongoose.model<IAnomalyDocument>('Anomaly', AnomalySchema);
