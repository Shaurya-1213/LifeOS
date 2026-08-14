import mongoose, { Document, Schema } from 'mongoose';

export interface ITimelineEvent extends Document {
  userId: string;
  eventId: string;
  entityType: string;
  entityId: string;
  provider: string;
  eventType: string;
  occurredAt: Date;
  title: string;
  description?: string;
  importance: string;
  visibility: string;
  metadata: any;
  preview?: any;
  navigation?: any;
  
  // Provenance
  schemaVersion: string;
  graphVersion: string;
  createdBy: string;
  generatedBy: string; // User | System | Automation | AI
  
  createdAt: Date;
}

const TimelineEventSchema = new Schema<ITimelineEvent>({
  userId: { type: String, required: true, index: true },
  eventId: { type: String, required: true, unique: true, index: true },
  entityType: { type: String, required: true },
  entityId: { type: String, required: true },
  provider: { type: String, required: true },
  eventType: { type: String, required: true },
  occurredAt: { type: Date, required: true, index: true },
  title: { type: String, required: true },
  description: { type: String },
  importance: { type: String, default: 'Normal' },
  visibility: { type: String, default: 'Private' },
  metadata: { type: Schema.Types.Mixed, default: {} },
  preview: { type: Schema.Types.Mixed },
  navigation: { type: Schema.Types.Mixed },
  
  schemaVersion: { type: String, default: '1.0' },
  graphVersion: { type: String, default: '1.0' },
  createdBy: { type: String, default: 'System' },
  generatedBy: { type: String, default: 'System' }
}, { timestamps: true });

TimelineEventSchema.index({ userId: 1, createdAt: -1 });
TimelineEventSchema.index({ entityId: 1 });

export const TimelineEventModel = mongoose.model<ITimelineEvent>('TimelineEvent', TimelineEventSchema);
