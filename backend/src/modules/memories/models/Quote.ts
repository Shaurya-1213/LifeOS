import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IQuote extends IBaseModel {
  text: string;
  author?: string;
  source?: string;
  category?: string;
  favorite: boolean;
  tags?: string[];
  language?: string;
  isOwnQuote: boolean;
}

const quoteSchema = new Schema<IQuote>({
  text: { type: String, required: true },
  author: { type: String, required: false },
  source: { type: String, required: false },
  category: { type: String, required: false },
  favorite: { type: Boolean, default: false },
  tags: [{ type: String }],
  language: { type: String, default: 'en' },
  isOwnQuote: { type: Boolean, default: false }
});

applyBaseSchema(quoteSchema);

export const Quote = mongoose.model<IQuote>('Quote', quoteSchema);
