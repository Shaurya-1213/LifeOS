import mongoose, { Document, Schema } from 'mongoose';

export interface ISearchSession extends Document {
  sessionId: string;
  userId: string;
  startedAt: Date;
  endedAt?: Date;
  queries: string[];
  clickedEntities: string[];
  openedEntity?: string;
  device?: string;
  platform?: string;
}

const SearchSessionSchema = new Schema<ISearchSession>(
  {
    sessionId: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
    startedAt: { type: Date, default: Date.now },
    endedAt: { type: Date },
    queries: [{ type: String }],
    clickedEntities: [{ type: String }],
    openedEntity: { type: String },
    device: { type: String },
    platform: { type: String },
  },
  { timestamps: true }
);

SearchSessionSchema.index({ userId: 1 });

export const SearchSessionModel = mongoose.model<ISearchSession>('SearchSession', SearchSessionSchema);
