import mongoose, { Document, Schema } from 'mongoose';
import { ExecutionStatus, StepExecutionLog, ConfirmationPayload } from '../../../shared/interfaces/workflow/Workflow';

export interface IWorkflowExecution extends Document {
  executionId: string;
  userId: string;
  workspaceId: string;
  workflowId: mongoose.Types.ObjectId;
  workflowName?: string;
  idempotencyKey?: string;
  status: ExecutionStatus;
  triggerType: string;
  triggerPayload: any;
  actionLogs: any[];
  stepLogs: StepExecutionLog[];
  confirmationPayload?: ConfirmationPayload;
  variables: Record<string, any>;
  metrics: {
    executionTimeMs: number;
    actionsExecuted: number;
    actionsFailed: number;
    retries: number;
    toolCalls: number;
    eventsPublished: number;
  };
  lastError?: string;
  failedStepIndex?: number;
  startedAt: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const WorkflowExecutionSchema = new Schema<IWorkflowExecution>({
  executionId: { type: String, required: true, unique: true, index: true },
  userId: { type: String, required: true, index: true },
  workspaceId: { type: String, required: true, default: 'default', index: true },
  workflowId: { type: Schema.Types.ObjectId, ref: 'Workflow', required: true, index: true },
  workflowName: { type: String },
  idempotencyKey: { type: String, unique: true, sparse: true, index: true },
  status: { 
    type: String, 
    enum: ['QUEUED', 'RUNNING', 'WAITING_CONFIRMATION', 'WAITING_FOR_NETWORK', 'COMPLETED', 'FAILED', 'CANCELLED', 'SKIPPED'], 
    default: 'QUEUED',
    index: true 
  },
  triggerType: { type: String, default: 'MANUAL' },
  triggerPayload: { type: Schema.Types.Mixed },
  actionLogs: [{ type: Schema.Types.Mixed }],
  stepLogs: [{
    stepIndex: { type: Number, required: true },
    actionId: { type: String, required: true },
    domain: { type: String, required: true },
    status: { type: String, required: true },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
    durationMs: { type: Number },
    error: { type: String },
    result: { type: Schema.Types.Mixed }
  }],
  confirmationPayload: {
    stepIndex: { type: Number },
    actionId: { type: String },
    domain: { type: String },
    description: { type: String },
    parameters: { type: Schema.Types.Mixed },
    affectedEntities: [{
      entityType: { type: String },
      entityId: { type: String },
      title: { type: String }
    }],
    requestedAt: { type: Date },
    confirmedAt: { type: Date },
    confirmedBy: { type: String }
  },
  variables: { type: Schema.Types.Mixed, default: {} },
  metrics: {
    executionTimeMs: { type: Number, default: 0 },
    actionsExecuted: { type: Number, default: 0 },
    actionsFailed: { type: Number, default: 0 },
    retries: { type: Number, default: 0 },
    toolCalls: { type: Number, default: 0 },
    eventsPublished: { type: Number, default: 0 }
  },
  lastError: { type: String },
  failedStepIndex: { type: Number },
  startedAt: { type: Date, default: Date.now },
  completedAt: { type: Date }
}, { timestamps: true });

WorkflowExecutionSchema.index({ workspaceId: 1, userId: 1, startedAt: -1 });
WorkflowExecutionSchema.index({ workspaceId: 1, status: 1 });

export const WorkflowExecutionModel = mongoose.model<IWorkflowExecution>('WorkflowExecution', WorkflowExecutionSchema);
