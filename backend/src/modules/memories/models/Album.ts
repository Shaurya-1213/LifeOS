import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IAlbum extends IBaseModel {
  title: string;
  description?: string;
  coverImage?: string;
  attachments?: string[];
  people?: mongoose.Types.ObjectId[];
  favorite: boolean;
  memoryIds?: mongoose.Types.ObjectId[];
  location?: string;
  startDate?: Date;
  endDate?: Date;
  tags?: string[];
}

const albumSchema = new Schema<IAlbum>({
  title: { type: String, required: true },
  description: { type: String, required: false },
  coverImage: { type: String, required: false },
  attachments: [{ type: String }],
  people: [{ type: Schema.Types.ObjectId, ref: 'Person' }],
  favorite: { type: Boolean, default: false },
  memoryIds: [{ type: Schema.Types.ObjectId, ref: 'Memory' }],
  location: { type: String, required: false },
  startDate: { type: Date, required: false },
  endDate: { type: Date, required: false },
  tags: [{ type: String }]
});

applyBaseSchema(albumSchema);

export const Album = mongoose.model<IAlbum>('Album', albumSchema);
