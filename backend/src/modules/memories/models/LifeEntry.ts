import { IBaseModel } from '../../../shared/models/BaseModel';
import mongoose from 'mongoose';
import { MoodEnum } from './Enums';

export interface ILifeEntry extends IBaseModel {
  title: string;
  date: Date;
  attachments?: string[];
  people?: mongoose.Types.ObjectId[]; // Ref Person
  location?: {
    name: string;
    coordinates?: {
      latitude: number;
      longitude: number;
    }
  };
  tags?: string[];
  favorite: boolean;
  mood?: MoodEnum;
  notes?: string;
}

// Since ILifeEntry is just an interface and not a collection, we do not apply mongoose schemas to it directly.
// Instead, other schemas will implement its fields.
export const lifeEntrySchemaFields = {
  title: { type: String, required: true },
  date: { type: Date, required: true },
  attachments: [{ type: String }],
  people: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Person' }],
  location: {
    name: { type: String, required: false },
    coordinates: {
      latitude: { type: Number, required: false },
      longitude: { type: Number, required: false }
    }
  },
  tags: [{ type: String }],
  favorite: { type: Boolean, default: false },
  mood: { type: String, enum: Object.values(MoodEnum), required: false },
  notes: { type: String, required: false }
};
