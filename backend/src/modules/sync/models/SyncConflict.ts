import mongoose, { Document, Schema } from 'mongoose';

export type ConflictStatus = 'PENDING' | 'AUTO_RESOLVED' | 'USER_REVIEW' | 'RESOLVED' | 'DISCARDED';
export type ResolutionStrategy = 'SERVER_WINS' | 'CLIENT_WINS' | 'THREE_WAY_MERGE' | 'MANUAL';

export interface ISyncConflict extends Document {
  conflictId: string;
  workspaceId: string;
  userId: string;
  entityType: string;
  entityId: string;
  status: ConflictStatus;
  baseVersion: number;
  serverVersion: number;
  clientVersion: number;
  serverData: Record<string, any>;
  clientData: Record<string, any>;
  resolvedData?: Record<string, any>;
  resolutionStrategy?: ResolutionStrategy;
  resolvedBy?: string;
  resolvedAt?: Date;
  diffSummary: string[];
}

const SyncConflictSchema = new Schema<ISyncConflict>(
  {
    conflictId: { type: String, required: true, unique: true, index: true },
    workspaceId: { type: String, required: true, index: true },
    userId: { type: String, required: true, index: true },
    entityType: { type: String, required: true },
    entityId: { type: String, required: true, index: true },
    status: {
      type: String,
      enum: ['PENDING', 'AUTO_RESOLVED', 'USER_REVIEW', 'RESOLVED', 'DISCARDED'],
      default: 'PENDING',
      index: true
    },
    baseVersion: { type: Number, default: 1 },
    serverVersion: { type: Number, required: true },
    clientVersion: { type: Number, required: true },
    serverData: { type: Schema.Types.Mixed, required: true },
    clientData: { type: Schema.Types.Mixed, required: true },
    resolvedData: { type: Schema.Types.Mixed },
    resolutionStrategy: {
      type: String,
      enum: ['SERVER_WINS', 'CLIENT_WINS', 'THREE_WAY_MERGE', 'MANUAL']
    },
    resolvedBy: { type: String },
    resolvedAt: { type: Date },
    diffSummary: [{ type: String }]
  },
  { timestamps: true }
);

SyncConflictSchema.index({ workspaceId: 1, status: 1 });

export const SyncConflictModel = mongoose.model<ISyncConflict>(
  'SyncConflict',
  SyncConflictSchema
);
