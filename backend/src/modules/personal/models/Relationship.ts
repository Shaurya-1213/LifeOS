import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IPeriodCycle {
  startDate: Date;
  endDate?: Date;
  cycleLength?: number; // calculated cycle length from previous cycle
  periodLength?: number; // length of period in days
  symptoms?: string[];
  notes?: string;
}

export interface IRelationship extends IBaseModel {
  personId: mongoose.Types.ObjectId;
  partnerName?: string;
  partnerId?: mongoose.Types.ObjectId; // if the partner is also a Person in the system
  anniversaryDate?: Date;
  
  // Period Tracker feature
  periodTrackingEnabled: boolean;
  averageCycleLength?: number;
  averagePeriodLength?: number;
  previousCycles?: IPeriodCycle[];
  estimatedNextPeriod?: Date;
  estimatedOvulation?: Date;
  fertileWindow?: { start: Date; end: Date };

  giftIdeas?: string[];
  importantDates?: { title: string; date: Date; reminder: boolean }[];
  sharedMemories?: string[];
  notes?: string;
}

const periodCycleSchema = new Schema<IPeriodCycle>({
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: false },
  cycleLength: { type: Number, required: false },
  periodLength: { type: Number, required: false },
  symptoms: [{ type: String }],
  notes: { type: String, required: false }
}, { _id: true });

const relationshipSchema = new Schema<IRelationship>({
  personId: { type: Schema.Types.ObjectId, ref: 'Person', required: true },
  partnerName: { type: String, required: false },
  partnerId: { type: Schema.Types.ObjectId, ref: 'Person', required: false },
  anniversaryDate: { type: Date, required: false },
  
  periodTrackingEnabled: { type: Boolean, default: false },
  averageCycleLength: { type: Number, required: false },
  averagePeriodLength: { type: Number, required: false },
  previousCycles: [periodCycleSchema],
  estimatedNextPeriod: { type: Date, required: false },
  estimatedOvulation: { type: Date, required: false },
  fertileWindow: {
    start: { type: Date, required: false },
    end: { type: Date, required: false }
  },

  giftIdeas: [{ type: String }],
  importantDates: [{
    title: { type: String, required: true },
    date: { type: Date, required: true },
    reminder: { type: Boolean, default: false }
  }],
  sharedMemories: [{ type: String }],
  notes: { type: String, required: false }
});

applyBaseSchema(relationshipSchema);

export const Relationship = mongoose.model<IRelationship>('Relationship', relationshipSchema);
