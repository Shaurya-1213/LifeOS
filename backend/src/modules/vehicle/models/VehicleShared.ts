import mongoose, { Schema } from 'mongoose';

export interface IOdometerEntry {
  date: Date;
  odometer: number;
  source: string; // e.g., 'Fuel Log', 'Service', 'Manual'
  notes?: string;
}

export const odometerEntrySchema = new Schema<IOdometerEntry>({
  date: { type: Date, required: true },
  odometer: { type: Number, required: true },
  source: { type: String, required: true },
  notes: { type: String, required: false }
}, { _id: false });

export interface IPartReplacement {
  part: string;
  brand?: string;
  cost: number;
  warranty?: string;
}

export const partReplacementSchema = new Schema<IPartReplacement>({
  part: { type: String, required: true },
  brand: { type: String, required: false },
  cost: { type: Number, required: true },
  warranty: { type: String, required: false }
}, { _id: false });
