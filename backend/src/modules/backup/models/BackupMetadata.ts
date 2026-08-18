import mongoose, { Document, Schema } from 'mongoose';

export type BackupType = 'FULL' | 'INCREMENTAL';
export type BackupStatus = 'IN_PROGRESS' | 'COMPLETED' | 'FAILED' | 'VERIFIED';

export interface IBackupMetadata extends Document {
  backupId: string;
  type: BackupType;
  startedAt: Date;
  completedAt?: Date;
  status: BackupStatus;
  sizeBytes: number;
  collections: string[];
  totalRecords: number;
  checksum: string;
  storageLocation: string;
  isEncrypted: boolean;
  verifiedAt?: Date;
  verificationReport?: {
    valid: boolean;
    collectionsChecked: number;
    recordsVerified: number;
    error?: string;
  };
  createdBy: string;
}

const BackupMetadataSchema = new Schema<IBackupMetadata>(
  {
    backupId: { type: String, required: true, unique: true, index: true },
    type: { type: String, enum: ['FULL', 'INCREMENTAL'], default: 'FULL' },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
    status: {
      type: String,
      enum: ['IN_PROGRESS', 'COMPLETED', 'FAILED', 'VERIFIED'],
      default: 'IN_PROGRESS',
      index: true
    },
    sizeBytes: { type: Number, default: 0 },
    collections: [{ type: String }],
    totalRecords: { type: Number, default: 0 },
    checksum: { type: String, default: '' },
    storageLocation: { type: String, required: true },
    isEncrypted: { type: Boolean, default: true },
    verifiedAt: { type: Date },
    verificationReport: {
      valid: { type: Boolean },
      collectionsChecked: { type: Number },
      recordsVerified: { type: Number },
      error: { type: String }
    },
    createdBy: { type: String, default: 'system' }
  },
  { timestamps: true }
);

export const BackupMetadataModel = mongoose.model<IBackupMetadata>(
  'BackupMetadata',
  BackupMetadataSchema
);
