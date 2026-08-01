import mongoose, { Document, Schema } from 'mongoose';

export interface IContextSnapshot extends Document {
  messageId: mongoose.Types.ObjectId;
  payload: any;
  toolsExecuted: string[];
  providerUsed: string;
  promptVersion: string;
  graphVersion: string;
}

const ContextSnapshotSchema = new Schema<IContextSnapshot>({
  messageId: { type: Schema.Types.ObjectId, ref: 'Message', required: true, unique: true },
  payload: { type: Schema.Types.Mixed, required: true },
  toolsExecuted: { type: [String], default: [] },
  providerUsed: { type: String, required: true },
  promptVersion: { type: String, required: true },
  graphVersion: { type: String, required: true }
});

export const ContextSnapshotModel = mongoose.model<IContextSnapshot>('ContextSnapshot', ContextSnapshotSchema);
