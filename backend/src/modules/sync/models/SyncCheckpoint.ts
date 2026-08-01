import mongoose, { Document, Schema } from 'mongoose';

export interface ISyncCheckpoint extends Document {
  deviceId: string;
  userId: string;
  domain: string;
  lastSyncedAt: Date;
}

const SyncCheckpointSchema = new Schema<ISyncCheckpoint>({
  deviceId: { type: String, required: true },
  userId: { type: String, required: true, index: true },
  domain: { type: String, required: true },
  lastSyncedAt: { type: Date, required: true }
});

// Composite unique index
SyncCheckpointSchema.index({ deviceId: 1, userId: 1, domain: 1 }, { unique: true });

export const SyncCheckpointModel = mongoose.model<ISyncCheckpoint>('SyncCheckpoint', SyncCheckpointSchema);
