import mongoose, { Document, Schema } from 'mongoose';
import { NotificationType, ReminderStatus, NotificationAction } from '../../../shared/interfaces/notification/Notification';

export interface INotification extends Document {
  userId: string;
  workspaceId?: string;
  providerName: string;
  entityType: string;
  entityId: string;
  notificationType: NotificationType;
  status: ReminderStatus;
  title: string;
  subtitle?: string;
  description?: string;
  priority: number;
  actions: NotificationAction[];
  deepLink?: string;
  scheduledFor: Date;
  readAt?: Date;
  dismissedAt?: Date;
  completedAt?: Date;
  snoozedUntil?: Date;
}

const NotificationSchema = new Schema<INotification>(
  {
    userId: { type: String, required: true, index: true },
    workspaceId: { type: String, index: true },
    providerName: { type: String, required: true },
    entityType: { type: String, required: true },
    entityId: { type: String, required: true },
    notificationType: { type: String, enum: Object.values(NotificationType), required: true },
    status: { type: String, enum: Object.values(ReminderStatus), default: ReminderStatus.Pending },
    title: { type: String, required: true },
    subtitle: { type: String },
    description: { type: String },
    priority: { type: Number, required: true },
    actions: { type: Schema.Types.Mixed, default: [] },
    deepLink: { type: String },
    scheduledFor: { type: Date, required: true },
    readAt: { type: Date },
    dismissedAt: { type: Date },
    completedAt: { type: Date },
    snoozedUntil: { type: Date },
  },
  { timestamps: true }
);

// Compound index for deduplication: providerName + entityType + entityId + notificationType + scheduledFor
NotificationSchema.index({ providerName: 1, entityType: 1, entityId: 1, notificationType: 1, scheduledFor: 1, userId: 1 }, { unique: true });
NotificationSchema.index({ workspaceId: 1, userId: 1, status: 1, scheduledFor: 1 });

export const NotificationModel = mongoose.model<INotification>('Notification', NotificationSchema);
