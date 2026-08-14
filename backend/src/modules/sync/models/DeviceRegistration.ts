import mongoose, { Document, Schema } from 'mongoose';

export interface IDeviceRegistration extends Document {
  deviceId: string;
  userId: string;
  platform: string;
  appVersion: string;
  timezone: string;
  locale: string;
  capabilities: string[];
  lastSeen: Date;
}

const DeviceRegistrationSchema = new Schema<IDeviceRegistration>({
  deviceId: { type: String, required: true, unique: true },
  userId: { type: String, required: true, index: true },
  platform: { type: String },
  appVersion: { type: String },
  timezone: { type: String },
  locale: { type: String },
  capabilities: [{ type: String }],
  lastSeen: { type: Date, default: Date.now }
});

DeviceRegistrationSchema.index({ userId: 1 });

export const DeviceRegistrationModel = mongoose.model<IDeviceRegistration>('DeviceRegistration', DeviceRegistrationSchema);
