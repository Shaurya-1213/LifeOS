import mongoose, { Document, Schema } from 'mongoose';

export interface ISearchPreferences extends Document {
  userId: string;
  defaultSort: string;
  suggestionsEnabled: boolean;
  highlightEnabled: boolean;
  previewEnabled: boolean;
  diagnosticsEnabled: boolean;
  excludedGroups: string[];
  resultLimit: number;
}

const SearchPreferencesSchema = new Schema<ISearchPreferences>(
  {
    userId: { type: String, required: true, unique: true },
    defaultSort: { type: String, default: 'relevance' },
    suggestionsEnabled: { type: Boolean, default: true },
    highlightEnabled: { type: Boolean, default: true },
    previewEnabled: { type: Boolean, default: true },
    diagnosticsEnabled: { type: Boolean, default: false },
    excludedGroups: [{ type: String }],
    resultLimit: { type: Number, default: 50 },
  },
  { timestamps: true }
);

SearchPreferencesSchema.index({ userId: 1 });

export const SearchPreferencesModel = mongoose.model<ISearchPreferences>('SearchPreferences', SearchPreferencesSchema);
