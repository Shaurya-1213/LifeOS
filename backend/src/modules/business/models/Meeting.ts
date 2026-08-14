import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { MeetingType } from '../../../shared/constants/BusinessEnums';

export interface IActionItem {
  title: string;
  completed: boolean;
  assignee?: mongoose.Types.ObjectId; // ref Person
  dueDate?: Date;
  linkedTask?: string; // string or reference to future tasks
}

const actionItemSchema = new Schema<IActionItem>({
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
  assignee: { type: Schema.Types.ObjectId, ref: 'Person', required: false },
  dueDate: { type: Date, required: false },
  linkedTask: { type: String, required: false }
}, { _id: false });

export interface IMeeting extends IBaseModel {
  workspaceId?: string;
  company?: mongoose.Types.ObjectId; // ref Company
  project?: mongoose.Types.ObjectId; // ref Project
  title: string;
  agenda?: string;
  meetingDate: Date;
  meetingType: MeetingType;
  location?: mongoose.Types.ObjectId; // ref Place
  participants?: mongoose.Types.ObjectId[]; // ref Person
  documents?: mongoose.Types.ObjectId[]; // ref Document
  attachments?: mongoose.Types.ObjectId[]; // ref Attachment
  meetingNotes?: string;
  actionItems?: IActionItem[];
  favorite: boolean;
}

const meetingSchema = new Schema<IMeeting>({
  workspaceId: { type: String, required: false },
  company: { type: Schema.Types.ObjectId, ref: 'Company', required: false },
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: false },
  title: { type: String, required: true },
  agenda: { type: String, required: false },
  meetingDate: { type: Date, required: true },
  meetingType: { type: String, enum: Object.values(MeetingType), default: MeetingType.Online },
  location: { type: Schema.Types.ObjectId, ref: 'Place', required: false },
  participants: [{ type: Schema.Types.ObjectId, ref: 'Person' }],
  documents: [{ type: Schema.Types.ObjectId, ref: 'Document' }],
  attachments: [{ type: Schema.Types.ObjectId, ref: 'Attachment' }],
  meetingNotes: { type: String, required: false },
  actionItems: [{ type: actionItemSchema }],
  favorite: { type: Boolean, default: false }
});

applyBaseSchema(meetingSchema);

actionItemSchema.index({ workspaceId: 1 });

export const Meeting = mongoose.model<IMeeting>('Meeting', meetingSchema);
