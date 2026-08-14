import mongoose, { Document, Schema } from 'mongoose';

export interface ISyncConflict extends Document {
  conflictId: string;
  userId: string;
  deviceId: string;
  domain: string;
  entityId: string;
  category: string;
  clientPayload: any;
  serverPayload: any;
  status: 'Pending' | 'Resolved';
  resolutionStrategy?: string;
  createdAt: Date;
}

const SyncConflictSchema = new Schema<ISyncConflict>({
  conflictId: { type: String, required: true, unique: true },
  userId: { type: String, required: true, index: true },
  deviceId: { type: String, required: true },
  domain: { type: String, required: true },
  entityId: { type: String, required: true },
  category: { type: String, required: true },
  clientPayload: { type: Schema.Types.Mixed },
  serverPayload: { type: Schema.Types.Mixed },
  status: { type: String, enum: ['Pending', 'Resolved'], default: 'Pending' },
  resolutionStrategy: { type: String },
  createdAt: { type: Date, default: Date.now }
});

SyncConflictSchema.index({ userId: 1, createdAt: -1 });
SyncConflictSchema.index({ entityId: 1 });
SyncConflictSchema.index({ status: 1 });

export const SyncConflictModel = mongoose.model<ISyncConflict>('SyncConflict', SyncConflictSchema);
