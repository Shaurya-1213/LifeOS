import { Schema } from 'mongoose';

export interface IGeoLocation {
  latitude: number;
  longitude: number;
  altitude?: number;
  accuracy?: number;
  timestamp?: Date;
}

export const GeoLocationSchema = new Schema<IGeoLocation>({
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  altitude: { type: Number, required: false },
  accuracy: { type: Number, required: false },
  timestamp: { type: Date, required: false }
}, { _id: false });
