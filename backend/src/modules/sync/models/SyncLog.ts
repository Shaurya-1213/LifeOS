import mongoose, { Document, Schema } from 'mongoose';

export interface ISyncLog extends Document {
  deviceId: string;
  userId: string;
  batchId: string;
  operations: any[];
  status: 'Pending' | 'Completed' | 'Failed';
  startedAt: Date;
  completedAt?: Date;
}

const SyncLogSchema = new Schema<ISyncLog>({
  deviceId: { type: String, required: true },
  userId: { type: String, required: true, index: true },
  batchId: { type: String, required: true, unique: true },
  operations: [{ type: Schema.Types.Mixed }],
  status: { type: String, enum: ['Pending', 'Completed', 'Failed'], default: 'Pending' },
  startedAt: { type: Date, default: Date.now },
  completedAt: { type: Date }
});

SyncLogSchema.index({ userId: 1, startedAt: -1 });
SyncLogSchema.index({ status: 1 });

export const SyncLogModel = mongoose.model<ISyncLog>('SyncLog', SyncLogSchema);
