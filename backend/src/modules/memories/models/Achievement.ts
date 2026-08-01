import mongoose, { Schema } from 'mongoose';
import { applyBaseSchema } from '../../../shared/models/BaseModel';
import { ILifeEntry, lifeEntrySchemaFields } from './LifeEntry';

export interface IAchievement extends ILifeEntry {
  description?: string;
  category: string;
  importance: number; // e.g. 1-10
  certificate?: string; // Attachment URL
  relatedProject?: string; // Reference or string
}

const achievementSchema = new Schema<IAchievement>({
  ...lifeEntrySchemaFields,
  description: { type: String, required: false },
  category: { type: String, required: true },
  importance: { type: Number, default: 5 },
  certificate: { type: String, required: false },
  relatedProject: { type: String, required: false }
});

applyBaseSchema(achievementSchema);

export const Achievement = mongoose.model<IAchievement>('Achievement', achievementSchema);
