import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { IReview, reviewSchema } from './FoodItem';

export interface IFoodExperience extends IBaseModel {
  workspaceId?: string;
  foodItem: mongoose.Types.ObjectId; // ref FoodItem
  place?: mongoose.Types.ObjectId; // ref Place
  visitDate: Date;
  people?: mongoose.Types.ObjectId[]; // ref Person
  photos?: mongoose.Types.ObjectId[]; // ref Attachment
  rating?: number;
  review?: IReview;
  expenses?: mongoose.Types.ObjectId[]; // ref Transaction
  memories?: mongoose.Types.ObjectId[]; // ref Memory
  favorite: boolean;
  notes?: string;
}

const foodExperienceSchema = new Schema<IFoodExperience>({
  workspaceId: { type: String, required: false },
  foodItem: { type: Schema.Types.ObjectId, ref: 'FoodItem', required: true },
  place: { type: Schema.Types.ObjectId, ref: 'Place', required: false },
  visitDate: { type: Date, required: true },
  people: [{ type: Schema.Types.ObjectId, ref: 'Person' }],
  photos: [{ type: Schema.Types.ObjectId, ref: 'Attachment' }],
  rating: { type: Number, required: false },
  review: { type: reviewSchema, required: false },
  expenses: [{ type: Schema.Types.ObjectId }], // loose ref to Finance Transaction
  memories: [{ type: Schema.Types.ObjectId, ref: 'Memory' }],
  favorite: { type: Boolean, default: false },
  notes: { type: String, required: false }
});

applyBaseSchema(foodExperienceSchema);

foodExperienceSchema.index({ workspaceId: 1 });

export const FoodExperience = mongoose.model<IFoodExperience>('FoodExperience', foodExperienceSchema);
