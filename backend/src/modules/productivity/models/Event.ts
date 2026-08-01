import { Schema, model } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { ColorEnum } from '../../../shared/constants/enums';
import { IReminder, IAttachment } from '../../../shared/types';
import { ReminderSchema, AttachmentSchema } from '../../../shared/models/schemas';

export interface IEvent extends IBaseModel {
  title: string;
  description?: string;
  location?: string;
  startDate: Date;
  endDate: Date;
  allDay: boolean;
  color: ColorEnum;
  category: string;
  reminder?: IReminder;
  attachments?: IAttachment[];
  notes?: string;
  userId: string;
}

const eventSchema = new Schema<IEvent>({
  title: { type: String, required: true },
  description: { type: String },
  location: { type: String },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  allDay: { type: Boolean, default: false },
  color: { type: String, enum: Object.values(ColorEnum), default: ColorEnum.PRIMARY },
  category: { type: String, required: true },
  reminder: { type: ReminderSchema },
  attachments: { type: [AttachmentSchema] },
  notes: { type: String },
  userId: { type: String, required: true, index: true },
});

applyBaseSchema(eventSchema);
export const Event = model<IEvent>('Event', eventSchema);
