import mongoose, { Document, Schema } from 'mongoose';

export interface IGraphNode extends Document {
  userId: string;
  entityId: string;
  entityType: string;
  labels: string[];
  title: string;
  subtitle?: string;
  icon?: string;
  color?: string;
  metadata: any;
  deepLink?: string;
  searchable: boolean;
  favorite: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GraphNodeSchema = new Schema<IGraphNode>(
  {
    userId: { type: String, required: true, index: true },
    entityId: { type: String, required: true },
    entityType: { type: String, required: true },
    labels: { type: [String], default: [] },
    title: { type: String, required: true },
    subtitle: { type: String },
    icon: { type: String },
    color: { type: String },
    metadata: { type: Schema.Types.Mixed, default: {} },
    deepLink: { type: String },
    searchable: { type: Boolean, default: true },
    favorite: { type: Boolean, default: false }
  },
  { timestamps: true }
);

GraphNodeSchema.index({ userId: 1, entityId: 1 }, { unique: true });

export const GraphNodeModel = mongoose.model<IGraphNode>('GraphNode', GraphNodeSchema);
