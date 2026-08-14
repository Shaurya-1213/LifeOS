import mongoose, { Document, Schema } from 'mongoose';

export interface ITriggerRule extends Document {
  userId: string;
  workflowId: mongoose.Types.ObjectId;
  triggerType: 'Event' | 'Schedule' | 'Manual' | 'AI';
  priority: 'Critical' | 'High' | 'Normal' | 'Low' | 'Background';
  config: any; // e.g. { eventName: 'NotificationCreated' } or { cron: '0 9 * * *' }
  isActive: boolean;
}

const TriggerRuleSchema = new Schema<ITriggerRule>({
  userId: { type: String, required: true, index: true },
  workflowId: { type: Schema.Types.ObjectId, ref: 'Workflow', required: true },
  triggerType: { type: String, enum: ['Event', 'Schedule', 'Manual', 'AI'], required: true },
  priority: { type: String, enum: ['Critical', 'High', 'Normal', 'Low', 'Background'], default: 'Normal' },
  config: { type: Schema.Types.Mixed, required: true },
  isActive: { type: Boolean, default: true }
});

TriggerRuleSchema.index({ userId: 1 });

export const TriggerRuleModel = mongoose.model<ITriggerRule>('TriggerRule', TriggerRuleSchema);
