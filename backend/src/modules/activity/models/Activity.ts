import mongoose, { Schema, Document } from 'mongoose';
import { applyBaseSchema, IBaseModel } from '../../../shared/models/BaseModel';

export type ActivityAction = 'CREATE' | 'UPDATE' | 'DELETE' | 'ARCHIVE' | 'RESTORE' | 'VIEW' | 'COMPLETE';

export interface IActivity extends IBaseModel {
  entityType: string;
  entityId: string;
  action: ActivityAction;
  description: string;
  metadata?: {
    entityTitle?: string;
    navigation?: {
      stack?: string;
      screen?: string;
      params?: any;
      entityType?: string;
      entityId?: string;
    };
    [key: string]: any;
  };
}

const ActivitySchema = new Schema<IActivity>(
  {
    entityType: { type: String, required: true, index: true },
    entityId: { type: String, required: true, index: true },
    action: {
      type: String,
      enum: ['CREATE', 'UPDATE', 'DELETE', 'ARCHIVE', 'RESTORE', 'VIEW', 'COMPLETE'],
      required: true,
      index: true,
    },
    description: { type: String, required: true },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  {
    timestamps: true,
  }
);

applyBaseSchema(ActivitySchema);

// Compound index for efficient user/workspace timeline queries
ActivitySchema.index({ userId: 1, workspaceId: 1, createdAt: -1 });
ActivitySchema.index({ workspaceId: 1, createdAt: -1 });
ActivitySchema.index({ workspaceId: 1, action: 1, createdAt: -1 });

export const ActivityModel = mongoose.model<IActivity>('Activity', ActivitySchema);
