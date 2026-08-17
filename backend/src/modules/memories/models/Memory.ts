import mongoose, { Schema } from 'mongoose';
import { applyBaseSchema } from '../../../shared/models/BaseModel';
import { ILifeEntry, lifeEntrySchemaFields } from './LifeEntry';
import { WeatherEnum } from './Enums';

export interface IMemory extends ILifeEntry {
  description?: string;
  weather?: WeatherEnum;
  relatedEvent?: string; // ObjectId or string depending on Event model
  visibility: 'Public' | 'Private' | 'Family';
  aiMetadata?: {
    summary: string | null;
    keywords: string[] | null;
    emotion: string | null;
    importance: number | null;
  };
  searchText?: string;
}

const memorySchema = new Schema<IMemory>({
  ...lifeEntrySchemaFields,
  description: { type: String, required: false },
  weather: { type: String, enum: Object.values(WeatherEnum), required: false },
  relatedEvent: { type: String, required: false },
  visibility: { type: String, enum: ['Public', 'Private', 'Family'], default: 'Private' },
  aiMetadata: {
    summary: { type: String, default: null },
    keywords: { type: [String], default: null },
    emotion: { type: String, default: null },
    importance: { type: Number, default: null }
  },
  searchText: { type: String, required: false }
});

applyBaseSchema(memorySchema);

// Pre-save hook to generate searchText for indexing
memorySchema.pre('save', function(next?: any) {
  const memory = this as any;
  const parts = [
    memory.title,
    memory.description,
    memory.tags?.join(' '),
    memory.location?.name,
    memory.notes
  ].filter(Boolean);
  
  memory.searchText = parts.join(' ').toLowerCase();
  if (typeof next === 'function') next();
});

export const Memory = mongoose.model<IMemory>('Memory', memorySchema);
