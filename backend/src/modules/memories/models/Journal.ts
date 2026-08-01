import mongoose, { Schema } from 'mongoose';
import { applyBaseSchema } from '../../../shared/models/BaseModel';
import { ILifeEntry, lifeEntrySchemaFields } from './LifeEntry';

export interface IJournal extends ILifeEntry {
  content: string; // Stored as plain text (Markdown compatible)
}

const journalSchema = new Schema<IJournal>({
  ...lifeEntrySchemaFields,
  content: { type: String, required: true }
});

applyBaseSchema(journalSchema);

export const Journal = mongoose.model<IJournal>('Journal', journalSchema);
