import { ColorEnum, Priority, RepeatType, TaskStatus, ReminderType } from '../../../shared/constants/enums';
import { IReminder, IAttachment, ISubtask } from '../../../shared/types';

export interface IBaseModel {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export interface IRoutine extends IBaseModel {
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  repeatType: RepeatType;
  daysOfWeek?: number[];
  priority: Priority;
  isCompleted: boolean;
  color: ColorEnum;
  icon: string;
  notes?: string;
  order: number;
}

export interface ITask extends IBaseModel {
  title: string;
  description?: string;
  category: string;
  priority: Priority;
  status: TaskStatus;
  dueDate?: string;
  dueTime?: string;
  repeatType: RepeatType;
  reminder?: IReminder;
  attachments?: IAttachment[];
  subtasks?: ISubtask[];
  notes?: string;
}

export interface IEvent extends IBaseModel {
  title: string;
  description?: string;
  location?: string;
  startDate: string;
  endDate: string;
  allDay: boolean;
  color: ColorEnum;
  category: string;
  reminder?: IReminder;
  attachments?: IAttachment[];
  notes?: string;
}

export interface IBirthday extends IBaseModel {
  name: string;
  relationship: string;
  dateOfBirth: string;
  phone?: string;
  photo?: string;
  giftIdeas?: string[];
  notes?: string;
  favorite: boolean;
  favoriteGift?: string;
  lastGift?: string;
  giftBudget?: number;
}
