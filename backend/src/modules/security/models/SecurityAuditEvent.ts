import mongoose, { Document, Schema } from 'mongoose';

export type SecurityAction =
  | 'LOGIN'
  | 'LOGOUT'
  | 'AUTH_FAILURE'
  | 'WORKSPACE_SWITCH'
  | 'PERMISSION_CHANGE'
  | 'WORKFLOW_CREATE'
  | 'WORKFLOW_EXECUTE'
  | 'CONFIRMATION_APPROVAL'
  | 'PERMANENT_DELETE'
  | 'RECOVERY'
  | 'API_KEY_CHANGE'
  | 'CONFIG_CHANGE';

export type SecuritySeverity = 'INFO' | 'WARNING' | 'CRITICAL';

export interface ISecurityAuditEvent extends Document {
  eventId: string;
  action: SecurityAction;
  severity: SecuritySeverity;
  userId: string;
  workspaceId: string;
  ipAddress?: string;
  userAgent?: string;
  resourceType?: string;
  resourceId?: string;
  details?: Record<string, any>;
  correlationId?: string;
  timestamp: Date;
}

const SecurityAuditEventSchema = new Schema<ISecurityAuditEvent>(
  {
    eventId: { type: String, required: true, unique: true, index: true },
    action: {
      type: String,
      required: true,
      index: true
    },
    severity: {
      type: String,
      enum: ['INFO', 'WARNING', 'CRITICAL'],
      default: 'INFO',
      index: true
    },
    userId: { type: String, required: true, index: true },
    workspaceId: { type: String, required: true, index: true },
    ipAddress: { type: String },
    userAgent: { type: String },
    resourceType: { type: String },
    resourceId: { type: String },
    details: { type: Schema.Types.Mixed },
    correlationId: { type: String, index: true },
    timestamp: { type: Date, default: Date.now, index: true }
  },
  { timestamps: true }
);

SecurityAuditEventSchema.index({ workspaceId: 1, action: 1 });
SecurityAuditEventSchema.index({ workspaceId: 1, timestamp: -1 });

export const SecurityAuditEventModel = mongoose.model<ISecurityAuditEvent>(
  'SecurityAuditEvent',
  SecurityAuditEventSchema
);
