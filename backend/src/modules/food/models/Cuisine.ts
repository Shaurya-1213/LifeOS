import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface ICuisine extends IBaseModel {
  workspaceId?: string;
  name: string;
  country?: string;
  color: string;
  icon?: string;
}

const cuisineSchema = new Schema<ICuisine>({
  workspaceId: { type: String, required: false },
  name: { type: String, required: true },
  country: { type: String, required: false },
  color: { type: String, required: true },
  icon: { type: String, required: false }
});

applyBaseSchema(cuisineSchema);

cuisineSchema.index({ workspaceId: 1 });

export const Cuisine = mongoose.model<ICuisine>('Cuisine', cuisineSchema);
