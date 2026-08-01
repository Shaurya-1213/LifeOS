import { Schema, model } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IBirthday extends IBaseModel {
  name: string;
  relationship: string;
  dateOfBirth: Date;
  phone?: string;
  photo?: string;
  giftIdeas?: string[];
  notes?: string;
  favorite: boolean;
  favoriteGift?: string;
  lastGift?: string;
  giftBudget?: number;
  userId: string;
}

const birthdaySchema = new Schema<IBirthday>({
  name: { type: String, required: true },
  relationship: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  phone: { type: String },
  photo: { type: String },
  giftIdeas: { type: [String] },
  notes: { type: String },
  favorite: { type: Boolean, default: false },
  favoriteGift: { type: String },
  lastGift: { type: String },
  giftBudget: { type: Number },
  userId: { type: String, required: true, index: true },
});

applyBaseSchema(birthdaySchema);
export const Birthday = model<IBirthday>('Birthday', birthdaySchema);
