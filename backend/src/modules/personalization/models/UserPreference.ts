import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { UserPreference } from '../../../shared/interfaces/personalization/index';

export interface IUserPreference extends IBaseModel, Omit<UserPreference, 'workspaceId'> {
  workspaceId: any;
}

const UserPreferenceSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true },
  type: { type: String, required: true },
  scope: { type: String, required: true },
  key: { type: String, required: true },
  value: { type: Schema.Types.Mixed }
}, { timestamps: true });

applyBaseSchema(UserPreferenceSchema);
UserPreferenceSchema.index({ workspaceId: 1, userId: 1, type: 1, key: 1 }, { unique: true });

export const UserPreferenceModel = mongoose.model<IUserPreference>('UserPreference', UserPreferenceSchema);
