import { Schema } from 'mongoose';
import { ReminderType } from '../constants/enums';

export const ReminderSchema = new Schema({
  enabled: { type: Boolean, default: false },
  type: { type: String, enum: Object.values(ReminderType), default: ReminderType.ONE_TIME },
  date: { type: Date },
  time: { type: String },
  repeat: { type: String },
  timezone: { type: String },
  snooze: { type: Boolean, default: true },
  sound: { type: String },
  vibration: { type: Boolean, default: true }
}, { _id: false });

export const AttachmentSchema = new Schema({
  id: { type: String, required: true },
  type: { type: String, required: true },
  url: { type: String, required: true },
  thumbnail: { type: String },
  size: { type: Number },
  mimeType: { type: String }
}, { _id: false });

export const SubtaskSchema = new Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  isCompleted: { type: Boolean, default: false }
}, { _id: false });
