import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IVisitedPlace extends IBaseModel {
  place: mongoose.Types.ObjectId;
  visitDate: Date;
  rating?: number;
  review?: string;
  favorite: boolean;
  photos?: string[];
  people?: mongoose.Types.ObjectId[];
  expenses?: mongoose.Types.ObjectId[];
  memories?: mongoose.Types.ObjectId[];
  visitCount: number;
}

const visitedPlaceSchema = new Schema<IVisitedPlace>({
  place: { type: Schema.Types.ObjectId, ref: 'Place', required: true },
  visitDate: { type: Date, required: true },
  rating: { type: Number, required: false },
  review: { type: String, required: false },
  favorite: { type: Boolean, default: false },
  photos: [{ type: String }],
  people: [{ type: Schema.Types.ObjectId, ref: 'Person' }],
  expenses: [{ type: Schema.Types.ObjectId, ref: 'Finance' }],
  memories: [{ type: Schema.Types.ObjectId, ref: 'Memory' }],
  visitCount: { type: Number, default: 1 }
});

applyBaseSchema(visitedPlaceSchema);

export const VisitedPlace = mongoose.model<IVisitedPlace>('VisitedPlace', visitedPlaceSchema);
