import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IGenre extends IBaseModel {
  workspaceId?: string;
  name: string;
  color: string;
  icon?: string;
}

const genreSchema = new Schema<IGenre>({
  workspaceId: { type: String, required: false },
  name: { type: String, required: true },
  color: { type: String, required: true },
  icon: { type: String, required: false }
});

applyBaseSchema(genreSchema);

genreSchema.index({ workspaceId: 1 });

export const Genre = mongoose.model<IGenre>('Genre', genreSchema);
