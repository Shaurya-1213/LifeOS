import mongoose, { Document, Schema } from 'mongoose';

export interface IConversation extends Document {
  userId: string;
  workspaceId?: string;
  title: string;
  activeModel: string;
  status: 'active' | 'archived';
  startedAt: Date;
  lastActiveAt: Date;
}

const ConversationSchema = new Schema<IConversation>({
  userId: { type: String, required: true, index: true },
  workspaceId: { type: String, default: 'default', index: true },
  title: { type: String, default: 'New Conversation' },
  activeModel: { type: String, required: true },
  status: { type: String, enum: ['active', 'archived'], default: 'active' },
  startedAt: { type: Date, default: Date.now },
  lastActiveAt: { type: Date, default: Date.now }
});

ConversationSchema.index({ userId: 1 });
ConversationSchema.index({ workspaceId: 1 });
ConversationSchema.index({ status: 1 });

export const ConversationModel = mongoose.model<IConversation>('Conversation', ConversationSchema);
