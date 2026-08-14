import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { SessionState } from '../../../shared/constants/SecurityEnums';

export interface IUserSession extends IBaseModel {
  userId: string;
  deviceId?: string;
  deviceName?: string;
  platform?: string;
  appVersion?: string;
  ipAddress?: string;
  state: SessionState;
  lastActiveAt: Date;
  expiresAt: Date;
}

const UserSessionSchema = new Schema<IUserSession>({
  userId: { type: String, required: true, index: true },
  deviceId: { type: String },
  deviceName: { type: String },
  platform: { type: String },
  appVersion: { type: String },
  ipAddress: { type: String },
  state: { type: String, enum: Object.values(SessionState), default: SessionState.ACTIVE },
  lastActiveAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true }
}, { timestamps: true });

applyBaseSchema(UserSessionSchema);
UserSessionSchema.index({ userId: 1 });

export const UserSessionModel = mongoose.model<IUserSession>('UserSession', UserSessionSchema);
