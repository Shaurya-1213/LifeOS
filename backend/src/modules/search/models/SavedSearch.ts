import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface ISavedSearch extends IBaseModel {
  title: string;
  query: string;
  icon?: string;
  color?: string;
  favorite: boolean;
  pinned: boolean;
  executionCount: number;
  lastExecuted?: Date;
  filters: any;
}

const SavedSearchSchema = new Schema<ISavedSearch>(
  {
    title: { type: String, required: true },
    query: { type: String, required: true },
    icon: { type: String },
    color: { type: String },
    favorite: { type: Boolean, default: false },
    pinned: { type: Boolean, default: false },
    executionCount: { type: Number, default: 0 },
    lastExecuted: { type: Date },
    filters: { type: Schema.Types.Mixed, default: {} },
    createdBy: { type: String, required: true },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

applyBaseSchema(SavedSearchSchema);
export const SavedSearchModel = mongoose.model<ISavedSearch>('SavedSearch', SavedSearchSchema);
