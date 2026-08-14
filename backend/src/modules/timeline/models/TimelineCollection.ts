import mongoose, { Document, Schema } from 'mongoose';

export interface ITimelineCollection extends Document {
  userId: string;
  name: string;
  type: 'Bookmarks' | 'Highlights' | 'Favorites' | 'Pinned' | 'Shared' | 'Custom';
  eventIds: string[]; // References TimelineEvent.eventId
  metadata: any;
  createdAt: Date;
  updatedAt: Date;
}

const TimelineCollectionSchema = new Schema<ITimelineCollection>({
  userId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['Bookmarks', 'Highlights', 'Favorites', 'Pinned', 'Shared', 'Custom'], required: true },
  eventIds: [{ type: String }],
  metadata: { type: Schema.Types.Mixed, default: {} }
}, { timestamps: true });

TimelineCollectionSchema.index({ userId: 1, createdAt: -1 });

export const TimelineCollectionModel = mongoose.model<ITimelineCollection>('TimelineCollection', TimelineCollectionSchema);
