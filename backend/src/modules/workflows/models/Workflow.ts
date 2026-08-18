import mongoose, { Document, Schema } from 'mongoose';
import { TriggerConfig, ExecutionPolicy, IWorkflowActionConfig } from '../../../shared/interfaces/workflow/Workflow';

export interface IWorkflow extends Document {
  userId: string;
  workspaceId: string;
  name: string;
  description: string;
  version: number;
  previousVersionId?: mongoose.Types.ObjectId;
  isActive: boolean;
  publishedAt?: Date;
  createdFromTemplate?: mongoose.Types.ObjectId;
  trigger: TriggerConfig;
  executionPolicy: ExecutionPolicy;
  actions: IWorkflowActionConfig[];
  createdBy?: string;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const WorkflowSchema = new Schema<IWorkflow>({
  userId: { type: String, required: true, index: true },
  workspaceId: { type: String, required: true, default: 'default', index: true },
  name: { type: String, required: true },
  description: { type: String, default: '' },
  version: { type: Number, default: 1 },
  previousVersionId: { type: Schema.Types.ObjectId, ref: 'Workflow' },
  isActive: { type: Boolean, default: true },
  publishedAt: { type: Date },
  createdFromTemplate: { type: Schema.Types.ObjectId, ref: 'WorkflowTemplate' },
  trigger: { type: Schema.Types.Mixed, default: { type: 'MANUAL', enabled: true } },
  executionPolicy: {
    continueOnError: { type: Boolean, default: false },
    stopOnFailure: { type: Boolean, default: true },
    retryFailedAction: { type: Boolean, default: true },
    parallelExecution: { type: Boolean, default: false },
    timeoutMs: { type: Number, default: 30000 },
    maxRetries: { type: Number, default: 3 }
  },
  actions: [{
    id: { type: String, required: true },
    stepIndex: { type: Number, required: true },
    domain: { type: String, required: true },
    actionId: { type: String, required: true },
    name: { type: String },
    description: { type: String },
    parameters: { type: Schema.Types.Mixed, default: {} },
    requiresConfirmation: { type: Boolean, default: false },
    confirmationMessage: { type: String },
    condition: { type: Schema.Types.Mixed },
    retryPolicy: {
      maxRetries: { type: Number, default: 2 },
      backoffMs: { type: Number, default: 500 }
    },
    isDestructive: { type: Boolean, default: false },
    requiresOnline: { type: Boolean, default: false }
  }],
  createdBy: { type: String },
  updatedBy: { type: String }
}, { timestamps: true });

WorkflowSchema.index({ workspaceId: 1, userId: 1, isActive: 1 });
WorkflowSchema.index({ 'trigger.type': 1, 'trigger.eventName': 1, isActive: 1 });

export const WorkflowModel = mongoose.model<IWorkflow>('Workflow', WorkflowSchema);
