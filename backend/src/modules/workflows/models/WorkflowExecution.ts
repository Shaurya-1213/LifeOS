import mongoose, { Document, Schema } from 'mongoose';

export interface IWorkflowExecution extends Document {
  executionId: string;
  userId: string;
  workflowId: mongoose.Types.ObjectId;
  status: 'Pending' | 'Running' | 'Completed' | 'Failed' | 'Paused' | 'Cancelled';
  triggerPayload: any;
  actionLogs: any[];
  metrics: {
    executionTimeMs: number;
    actionsExecuted: number;
    actionsFailed: number;
    retries: number;
    toolCalls: number;
    eventsPublished: number;
  };
  startedAt: Date;
  completedAt?: Date;
}

const WorkflowExecutionSchema = new Schema<IWorkflowExecution>({
  executionId: { type: String, required: true, unique: true, index: true },
  userId: { type: String, required: true, index: true },
  workflowId: { type: Schema.Types.ObjectId, ref: 'Workflow', required: true },
  status: { type: String, enum: ['Pending', 'Running', 'Completed', 'Failed', 'Paused', 'Cancelled'], default: 'Pending' },
  triggerPayload: { type: Schema.Types.Mixed },
  actionLogs: [{ type: Schema.Types.Mixed }],
  metrics: {
    executionTimeMs: { type: Number, default: 0 },
    actionsExecuted: { type: Number, default: 0 },
    actionsFailed: { type: Number, default: 0 },
    retries: { type: Number, default: 0 },
    toolCalls: { type: Number, default: 0 },
    eventsPublished: { type: Number, default: 0 }
  },
  startedAt: { type: Date, default: Date.now },
  completedAt: { type: Date }
});

WorkflowExecutionSchema.index({ userId: 1 });
WorkflowExecutionSchema.index({ status: 1 });

export const WorkflowExecutionModel = mongoose.model<IWorkflowExecution>('WorkflowExecution', WorkflowExecutionSchema);
