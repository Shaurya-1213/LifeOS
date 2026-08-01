import mongoose, { Document, Schema } from 'mongoose';

// Immutable copy of the workflow definition at the exact time of execution
export interface IExecutionContext extends Document {
  executionId: string;
  workflowId: mongoose.Types.ObjectId;
  workflowVersion: number;
  resolvedActions: any[]; // The fully resolved graph of actions to execute
  evaluatedConditions: any;
  snapshotAt: Date;
}

const ExecutionContextSchema = new Schema<IExecutionContext>({
  executionId: { type: String, required: true, unique: true },
  workflowId: { type: Schema.Types.ObjectId, ref: 'Workflow', required: true },
  workflowVersion: { type: Number, required: true },
  resolvedActions: [{ type: Schema.Types.Mixed }],
  evaluatedConditions: { type: Schema.Types.Mixed },
  snapshotAt: { type: Date, default: Date.now }
});

export const ExecutionContextModel = mongoose.model<IExecutionContext>('ExecutionContext', ExecutionContextSchema);
