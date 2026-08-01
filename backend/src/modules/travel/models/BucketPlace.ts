import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IBucketPlace extends IBaseModel {
  place: mongoose.Types.ObjectId;
  priority: number; // e.g. 1-10
  reason?: string;
  plannedYear?: number;
  visited: boolean;
  dreamLevel: number;
  completedDate?: Date;
}

const bucketPlaceSchema = new Schema<IBucketPlace>({
  place: { type: Schema.Types.ObjectId, ref: 'Place', required: true },
  priority: { type: Number, default: 5 },
  reason: { type: String, required: false },
  plannedYear: { type: Number, required: false },
  visited: { type: Boolean, default: false },
  dreamLevel: { type: Number, default: 5 },
  completedDate: { type: Date, required: false }
});

applyBaseSchema(bucketPlaceSchema);

export const BucketPlace = mongoose.model<IBucketPlace>('BucketPlace', bucketPlaceSchema);
