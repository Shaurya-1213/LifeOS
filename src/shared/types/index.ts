import { ReminderType } from '../constants/enums';

export interface IReminder {
  enabled: boolean;
  type: ReminderType;
  date?: Date;
  time?: string;
  repeat?: string;
  timezone?: string;
  snooze?: boolean;
  sound?: string;
  vibration?: boolean;
}

export interface IAttachment {
  id: string;
  type: string;
  url: string;
  thumbnail?: string;
  size?: number;
  mimeType?: string;
}

export interface ISubtask {
  id: string;
  title: string;
  isCompleted: boolean;
}
