import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { TripStatus } from '../../../shared/constants/TravelEnums';

export interface ITravelCompanion {
  person: mongoose.Types.ObjectId;
  role?: string;
  notes?: string;
}

const travelCompanionSchema = new Schema<ITravelCompanion>({
  person: { type: Schema.Types.ObjectId, ref: 'Person', required: true },
  role: { type: String, required: false },
  notes: { type: String, required: false }
}, { _id: false });

export interface ITrip extends IBaseModel {
  title: string;
  description?: string;
  startDate?: Date;
  endDate?: Date;
  status: TripStatus;
  places?: mongoose.Types.ObjectId[];
  travelCompanions?: ITravelCompanion[];
  estimatedBudget?: number;
  actualExpense?: number;
  currency?: string;
  expenses?: mongoose.Types.ObjectId[];
  memories?: mongoose.Types.ObjectId[];
  attachments?: string[];
  coverImage?: string;
  favorite: boolean;
  notes?: string;
  aiMetadata?: {
    summary: string | null;
    highlights: string[] | null;
    keywords: string[] | null;
    recommendations: string[] | null;
    importance: number | null;
  };
  searchText?: string;
}

const tripSchema = new Schema<ITrip>({
  title: { type: String, required: true },
  description: { type: String, required: false },
  startDate: { type: Date, required: false },
  endDate: { type: Date, required: false },
  status: { type: String, enum: Object.values(TripStatus), default: TripStatus.Planning },
  places: [{ type: Schema.Types.ObjectId, ref: 'Place' }],
  travelCompanions: [travelCompanionSchema],
  estimatedBudget: { type: Number, required: false },
  actualExpense: { type: Number, required: false },
  currency: { type: String, default: 'USD' },
  expenses: [{ type: Schema.Types.ObjectId, ref: 'Finance' }], // Adjust ref based on actual Finance collection
  memories: [{ type: Schema.Types.ObjectId, ref: 'Memory' }],
  attachments: [{ type: String }],
  coverImage: { type: String, required: false },
  favorite: { type: Boolean, default: false },
  notes: { type: String, required: false },
  aiMetadata: {
    summary: { type: String, default: null },
    highlights: { type: [String], default: null },
    keywords: { type: [String], default: null },
    recommendations: { type: [String], default: null },
    importance: { type: Number, default: null }
  },
  searchText: { type: String, required: false }
});

applyBaseSchema(tripSchema);

tripSchema.pre('save', function(next: any) {
  const trip = this as any;
  const parts = [
    trip.title,
    trip.description,
    trip.notes
  ].filter(Boolean);
  
  trip.searchText = parts.join(' ').toLowerCase();
  next();
});

travelCompanionSchema.index({ status: 1 });

export const Trip = mongoose.model<ITrip>('Trip', tripSchema);
