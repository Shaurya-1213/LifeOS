import { Schema, model } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { ColorEnum, Priority, RepeatType } from '../../../shared/constants/enums';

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
  userId: string;
}

const routineSchema = new Schema<IRoutine>({
  title: { type: String, required: true },
  description: { type: String },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  repeatType: { type: String, enum: Object.values(RepeatType), default: RepeatType.DAILY },
  daysOfWeek: { type: [Number] },
  priority: { type: String, enum: Object.values(Priority), default: Priority.MEDIUM },
  isCompleted: { type: Boolean, default: false },
  color: { type: String, enum: Object.values(ColorEnum), default: ColorEnum.PRIMARY },
  icon: { type: String, required: true },
  notes: { type: String },
  order: { type: Number, default: 0 },
  userId: { type: String, required: true, index: true },
});

applyBaseSchema(routineSchema);
export const Routine = model<IRoutine>('Routine', routineSchema);
