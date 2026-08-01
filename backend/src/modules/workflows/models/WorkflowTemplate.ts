import mongoose, { Document, Schema } from 'mongoose';

export interface IWorkflowTemplate extends Document {
  name: string;
  description: string;
  category: string;
  tags: string[];
  requiredDomains: string[];
  estimatedActions: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  aiGenerated: boolean;
  definition: any; // The generic workflow blueprint
}

const WorkflowTemplateSchema = new Schema<IWorkflowTemplate>({
  name: { type: String, required: true },
  description: { type: String },
  category: { type: String, required: true },
  tags: [{ type: String }],
  requiredDomains: [{ type: String }],
  estimatedActions: { type: Number, default: 1 },
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
  aiGenerated: { type: Boolean, default: false },
  definition: { type: Schema.Types.Mixed, required: true }
});

export const WorkflowTemplateModel = mongoose.model<IWorkflowTemplate>('WorkflowTemplate', WorkflowTemplateSchema);
