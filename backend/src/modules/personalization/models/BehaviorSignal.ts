import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { BehaviorSignal } from '../../../shared/interfaces/personalization/index';

export interface IBehaviorSignal extends IBaseModel, Omit<BehaviorSignal, 'workspaceId'> {
  workspaceId: any;
}

const BehaviorSignalSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true },
  signalType: { type: String, required: true },
  source: { type: String, required: true },
  entityType: { type: String },
  entityId: { type: String },
  metadata: { type: Schema.Types.Mixed },
  timestamp: { type: Date, default: Date.now, index: true },
  weight: { type: Number, default: 1 }
}, { timestamps: true });

applyBaseSchema(BehaviorSignalSchema);
BehaviorSignalSchema.index({ workspaceId: 1, userId: 1, signalType: 1, timestamp: -1 });

export const BehaviorSignalModel = mongoose.model<IBehaviorSignal>('BehaviorSignal', BehaviorSignalSchema);
