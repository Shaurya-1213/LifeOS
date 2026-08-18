import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { PersonalizationProfile } from '../../../shared/interfaces/personalization/index';

export interface IPersonalizationProfile extends IBaseModel, Omit<PersonalizationProfile, 'workspaceId'> {
  workspaceId: any;
}

const DomainAffinitySchema = new Schema({
  domain: { type: String, required: true },
  score: { type: Number, required: true, min: 0, max: 1 },
  lastUpdated: { type: Date, default: Date.now }
}, { _id: false });

const PersonalizationProfileSchema = new Schema({
  userId: { type: Schema.Types.Mixed },
  workspaceId: { type: Schema.Types.Mixed, required: true },
  preferences: { type: Schema.Types.Mixed, default: {} },
  domainAffinities: [DomainAffinitySchema],
  dashboardPreferences: { type: Schema.Types.Mixed, default: {} },
  searchPreferences: { type: Schema.Types.Mixed, default: {} },
  notificationPreferences: { type: Schema.Types.Mixed, default: {} },
  intelligencePreferences: { type: Schema.Types.Mixed, default: {} },
  assistantPreferences: { type: Schema.Types.Mixed, default: {} }
}, { timestamps: true });

applyBaseSchema(PersonalizationProfileSchema);
PersonalizationProfileSchema.index({ workspaceId: 1, userId: 1 }, { unique: true });

export const PersonalizationProfileModel = mongoose.model<IPersonalizationProfile>('PersonalizationProfile', PersonalizationProfileSchema);
