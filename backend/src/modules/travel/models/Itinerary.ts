import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IItinerary extends IBaseModel {
  trip: mongoose.Types.ObjectId;
  day: number;
  title: string;
  startTime?: Date;
  endTime?: Date;
  place?: mongoose.Types.ObjectId;
  activities?: string[];
  notes?: string;
}

const itinerarySchema = new Schema<IItinerary>({
  trip: { type: Schema.Types.ObjectId, ref: 'Trip', required: true },
  day: { type: Number, required: true },
  title: { type: String, required: true },
  startTime: { type: Date, required: false },
  endTime: { type: Date, required: false },
  place: { type: Schema.Types.ObjectId, ref: 'Place', required: false },
  activities: [{ type: String }],
  notes: { type: String, required: false }
});

applyBaseSchema(itinerarySchema);

export const Itinerary = mongoose.model<IItinerary>('Itinerary', itinerarySchema);
