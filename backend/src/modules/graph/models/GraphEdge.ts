import mongoose, { Document, Schema } from 'mongoose';

export interface IGraphEdge extends Document {
  userId: string;
  source: string; // entityId
  target: string; // entityId
  relationshipType: string;
  weight: number;
  confidence: number;
  sourceType: string;
  graphVersion: string;
  isActive: boolean;
  metadata: any;
  createdAt: Date;
  updatedAt: Date;
}

const GraphEdgeSchema = new Schema<IGraphEdge>(
  {
    userId: { type: String, required: true, index: true },
    source: { type: String, required: true, index: true },
    target: { type: String, required: true, index: true },
    relationshipType: { type: String, required: true },
    weight: { type: Number, default: 1.0 },
    confidence: { type: Number, default: 1.0 },
    sourceType: { type: String, required: true },
    graphVersion: { type: String, required: true },
    isActive: { type: Boolean, default: true, index: true },
    metadata: { type: Schema.Types.Mixed, default: {} }
  },
  { timestamps: true }
);

// We don't enforce absolute uniqueness because multiple source types could discover the same edge,
// but we index it heavily for the RelationshipResolver.
GraphEdgeSchema.index({ userId: 1, source: 1, target: 1, relationshipType: 1 });

export const GraphEdgeModel = mongoose.model<IGraphEdge>('GraphEdge', GraphEdgeSchema);
