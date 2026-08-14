import mongoose, { Document, Schema } from 'mongoose';

export interface INotificationPreference extends Document {
  userId: string;
  quietHoursStart?: string; // "22:00"
  quietHoursEnd?: string;   // "07:00"
  priorityThreshold: number; // Only notify if priority >= X
  defaultSnoozeMinutes: number;
  groupingEnabled: boolean;
  futurePushEnabled: boolean;
  emailEnabled: boolean;
  smsEnabled: boolean;
}

const NotificationPreferenceSchema = new Schema<INotificationPreference>(
  {
    userId: { type: String, required: true, unique: true },
    quietHoursStart: { type: String },
    quietHoursEnd: { type: String },
    priorityThreshold: { type: Number, default: 0 },
    defaultSnoozeMinutes: { type: Number, default: 15 },
    groupingEnabled: { type: Boolean, default: true },
    futurePushEnabled: { type: Boolean, default: true },
    emailEnabled: { type: Boolean, default: false },
    smsEnabled: { type: Boolean, default: false },
  },
  { timestamps: true }
);

NotificationPreferenceSchema.index({ userId: 1 });

export const NotificationPreferenceModel = mongoose.model<INotificationPreference>('NotificationPreference', NotificationPreferenceSchema);
