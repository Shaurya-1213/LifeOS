import mongoose, { Document, Schema } from 'mongoose';
import { TriggerType, TriggerPriority } from '../../../shared/interfaces/workflow/Workflow';

export interface ITriggerRule extends Document {
  userId: string;
  workspaceId: string;
  workflowId: mongoose.Types.ObjectId;
  triggerType: string;
  priority: string;
  config: any; // e.g. { eventName: 'NotificationCreated' } or { cron: '0 9 * * *' }
  conditions?: any;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TriggerRuleSchema = new Schema<ITriggerRule>({
  userId: { type: String, required: true, index: true },
  workspaceId: { type: String, required: true, default: 'default', index: true },
  workflowId: { type: Schema.Types.ObjectId, ref: 'Workflow', required: true },
  triggerType: { type: String, required: true },
  priority: { type: String, default: 'Normal' },
  config: { type: Schema.Types.Mixed, required: true },
  conditions: { type: Schema.Types.Mixed },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

TriggerRuleSchema.index({ workspaceId: 1, triggerType: 1, isActive: 1 });
TriggerRuleSchema.index({ workspaceId: 1, 'config.eventName': 1, isActive: 1 });

export const TriggerRuleModel = mongoose.model<ITriggerRule>('TriggerRule', TriggerRuleSchema);
