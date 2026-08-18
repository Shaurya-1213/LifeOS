import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { PersonalizationSnapshot } from '../../../shared/interfaces/personalization/index';

export interface IPersonalizationSnapshot extends IBaseModel, Omit<PersonalizationSnapshot, 'workspaceId'> {
  workspaceId: any;
}

const PersonalizationSnapshotSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true },
  profile: { type: Schema.Types.Mixed, required: true }
}, { timestamps: true });

applyBaseSchema(PersonalizationSnapshotSchema);
PersonalizationSnapshotSchema.index({ workspaceId: 1, createdAt: -1 });

export const PersonalizationSnapshotModel = mongoose.model<IPersonalizationSnapshot>('PersonalizationSnapshot', PersonalizationSnapshotSchema);
