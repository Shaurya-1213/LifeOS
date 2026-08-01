import { z } from 'zod';
import { ColorEnum, Priority, RepeatType, TaskStatus, ReminderType } from '../../../shared/constants/enums';

const reminderSchema = z.object({
  enabled: z.boolean().default(false),
  type: z.nativeEnum(ReminderType).default(ReminderType.ONE_TIME),
  date: z.string().datetime().optional(),
  time: z.string().optional(),
  repeat: z.string().optional(),
  timezone: z.string().optional(),
  snooze: z.boolean().default(true),
  sound: z.string().optional(),
  vibration: z.boolean().default(true)
}).optional();

const attachmentSchema = z.object({
  id: z.string(),
  type: z.string(),
  url: z.string(),
  thumbnail: z.string().optional(),
  size: z.number().optional(),
  mimeType: z.string().optional()
});

const subtaskSchema = z.object({
  id: z.string(),
  title: z.string(),
  isCompleted: z.boolean().default(false)
});

export const createRoutineSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    startTime: z.string().min(1),
    endTime: z.string().min(1),
    repeatType: z.nativeEnum(RepeatType).default(RepeatType.DAILY),
    daysOfWeek: z.array(z.number().min(0).max(6)).optional(),
    priority: z.nativeEnum(Priority).default(Priority.MEDIUM),
    isCompleted: z.boolean().default(false),
    color: z.nativeEnum(ColorEnum).default(ColorEnum.PRIMARY),
    icon: z.string().min(1),
    notes: z.string().optional(),
    order: z.number().default(0)
  })
});

export const updateRoutineSchema = z.object({
  body: createRoutineSchema.shape.body.partial()
});

export const createTaskSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    category: z.string().min(1),
    priority: z.nativeEnum(Priority).default(Priority.MEDIUM),
    status: z.nativeEnum(TaskStatus).default(TaskStatus.TODO),
    dueDate: z.string().datetime().optional(),
    dueTime: z.string().optional(),
    repeatType: z.nativeEnum(RepeatType).default(RepeatType.NONE),
    reminder: reminderSchema,
    attachments: z.array(attachmentSchema).optional(),
    subtasks: z.array(subtaskSchema).optional(),
    notes: z.string().optional()
  })
});

export const updateTaskSchema = z.object({
  body: createTaskSchema.shape.body.partial()
});

export const createEventSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    location: z.string().optional(),
    startDate: z.string().datetime(),
    endDate: z.string().datetime(),
    allDay: z.boolean().default(false),
    color: z.nativeEnum(ColorEnum).default(ColorEnum.PRIMARY),
    category: z.string().min(1),
    reminder: reminderSchema,
    attachments: z.array(attachmentSchema).optional(),
    notes: z.string().optional()
  })
});

export const updateEventSchema = z.object({
  body: createEventSchema.shape.body.partial()
});

export const createBirthdaySchema = z.object({
  body: z.object({
    name: z.string().min(1),
    relationship: z.string().min(1),
    dateOfBirth: z.string().datetime(),
    phone: z.string().optional(),
    photo: z.string().optional(),
    giftIdeas: z.array(z.string()).optional(),
    notes: z.string().optional(),
    favorite: z.boolean().default(false),
    favoriteGift: z.string().optional(),
    lastGift: z.string().optional(),
    giftBudget: z.number().optional()
  })
});

export const updateBirthdaySchema = z.object({
  body: createBirthdaySchema.shape.body.partial()
});
