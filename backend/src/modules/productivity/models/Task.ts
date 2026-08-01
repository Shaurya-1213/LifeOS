import { Schema, model } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { Priority, RepeatType, TaskStatus } from '../../../shared/constants/enums';
import { IReminder, IAttachment, ISubtask } from '../../../shared/types';
import { ReminderSchema, AttachmentSchema, SubtaskSchema } from '../../../shared/models/schemas';

export interface ITask extends IBaseModel {
  title: string;
  description?: string;
  category: string;
  priority: Priority;
  status: TaskStatus;
  dueDate?: Date;
  dueTime?: string;
  repeatType: RepeatType;
  reminder?: IReminder;
  attachments?: IAttachment[];
  subtasks?: ISubtask[];
  notes?: string;
  userId: string;
}

const taskSchema = new Schema<ITask>({
  title: { type: String, required: true },
  description: { type: String },
  category: { type: String, required: true },
  priority: { type: String, enum: Object.values(Priority), default: Priority.MEDIUM },
  status: { type: String, enum: Object.values(TaskStatus), default: TaskStatus.TODO },
  dueDate: { type: Date },
  dueTime: { type: String },
  repeatType: { type: String, enum: Object.values(RepeatType), default: RepeatType.NONE },
  reminder: { type: ReminderSchema },
  attachments: { type: [AttachmentSchema] },
  subtasks: { type: [SubtaskSchema] },
  notes: { type: String },
  userId: { type: String, required: true, index: true },
});

applyBaseSchema(taskSchema);
export const Task = model<ITask>('Task', taskSchema);
