import mongoose, { Schema } from 'mongoose';
import { applyBaseSchema } from '../../../shared/models/BaseModel';
import { ILifeEntry, lifeEntrySchemaFields } from './LifeEntry';

export interface IReflection extends ILifeEntry {
  content: string; // Free Writing
  relatedMemory?: mongoose.Types.ObjectId;
  relatedAchievement?: mongoose.Types.ObjectId;
  relatedEvent?: mongoose.Types.ObjectId;
  relatedPerson?: mongoose.Types.ObjectId;
}

const reflectionSchema = new Schema<IReflection>({
  ...lifeEntrySchemaFields,
  content: { type: String, required: true },
  relatedMemory: { type: Schema.Types.ObjectId, ref: 'Memory', required: false },
  relatedAchievement: { type: Schema.Types.ObjectId, ref: 'Achievement', required: false },
  relatedEvent: { type: Schema.Types.ObjectId, required: false }, // assuming generic event ref
  relatedPerson: { type: Schema.Types.ObjectId, ref: 'Person', required: false }
});

applyBaseSchema(reflectionSchema);

export const Reflection = mongoose.model<IReflection>('Reflection', reflectionSchema);
