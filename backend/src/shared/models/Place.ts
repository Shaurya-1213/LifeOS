import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from './BaseModel';
import { PlaceType } from '../constants/TravelEnums';
import { IGeoLocation, GeoLocationSchema } from './GeoLocation';

export interface IPlace extends IBaseModel {
  name: string;
  type: PlaceType;
  country?: string;
  state?: string;
  city?: string;
  address?: string;
  geoLocation?: IGeoLocation;
  website?: string;
  phone?: string;
  rating?: number;
  coverImage?: string;
  attachments?: string[];
  notes?: string;
  tags?: string[];
  favorite: boolean;
  openingHours?: string;
  entryFee?: number;
  contact?: string;
  averageRating?: number;
  reviews?: string[]; // Alternatively this could be a subdocument or refs
}

const placeSchema = new Schema<IPlace>({
  name: { type: String, required: true },
  type: { type: String, enum: Object.values(PlaceType), required: true },
  country: { type: String, required: false },
  state: { type: String, required: false },
  city: { type: String, required: false },
  address: { type: String, required: false },
  geoLocation: { type: GeoLocationSchema, required: false },
  website: { type: String, required: false },
  phone: { type: String, required: false },
  rating: { type: Number, required: false },
  coverImage: { type: String, required: false },
  attachments: [{ type: String }],
  notes: { type: String, required: false },
  tags: [{ type: String }],
  favorite: { type: Boolean, default: false },
  openingHours: { type: String, required: false },
  entryFee: { type: Number, required: false },
  contact: { type: String, required: false },
  averageRating: { type: Number, required: false },
  reviews: [{ type: String }]
});

applyBaseSchema(placeSchema);

export const Place = mongoose.model<IPlace>('Place', placeSchema);
