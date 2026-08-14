import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IAuditLog extends IBaseModel {
  userId: string;
  workspaceId?: string;
  action: string;
  resourceType?: string;
  resourceId?: string;
  severity: string;
  metadata?: any;
  ipAddress?: string;
  userAgent?: string;
  timestamp: Date;
}

const AuditLogSchema = new Schema<IAuditLog>({
  userId: { type: String, required: true, index: true },
  workspaceId: { type: String, index: true },
  action: { type: String, required: true, index: true },
  resourceType: { type: String },
  resourceId: { type: String },
  severity: { type: String, required: true },
  metadata: { type: Schema.Types.Mixed },
  ipAddress: { type: String },
  userAgent: { type: String },
  timestamp: { type: Date, default: Date.now, index: true }
}, { timestamps: true });

applyBaseSchema(AuditLogSchema);
AuditLogSchema.index({ workspaceId: 1 });
AuditLogSchema.index({ userId: 1 });

export const AuditLogModel = mongoose.model<IAuditLog>('AuditLog', AuditLogSchema);
