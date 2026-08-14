import mongoose, { Document, Schema } from 'mongoose';

export interface IWorkflow extends Document {
  userId: string;
  name: string;
  description: string;
  version: number;
  previousVersionId?: mongoose.Types.ObjectId;
  isActive: boolean;
  publishedAt?: Date;
  createdFromTemplate?: mongoose.Types.ObjectId;
  triggerIds: mongoose.Types.ObjectId[];
  executionPolicy: any; // Mapped to ExecutionPolicy interface
  actions: any[]; // The sequence of action configurations
  createdAt: Date;
  updatedAt: Date;
}

const WorkflowSchema = new Schema<IWorkflow>({
  userId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  description: { type: String },
  version: { type: Number, default: 1 },
  previousVersionId: { type: Schema.Types.ObjectId, ref: 'Workflow' },
  isActive: { type: Boolean, default: true },
  publishedAt: { type: Date },
  createdFromTemplate: { type: Schema.Types.ObjectId, ref: 'WorkflowTemplate' },
  triggerIds: [{ type: Schema.Types.ObjectId, ref: 'TriggerRule' }],
  executionPolicy: { type: Schema.Types.Mixed, default: {} },
  actions: [{ type: Schema.Types.Mixed }]
}, { timestamps: true });

WorkflowSchema.index({ userId: 1, createdAt: -1 });

export const WorkflowModel = mongoose.model<IWorkflow>('Workflow', WorkflowSchema);
