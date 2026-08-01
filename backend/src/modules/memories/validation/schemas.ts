import { z } from 'zod';
import { MoodEnum, WeatherEnum } from '../models/Enums';

const lifeEntryBase = {
  title: z.string().min(1),
  date: z.string().or(z.date()),
  attachments: z.array(z.string()).optional(),
  people: z.array(z.string()).optional(),
  location: z.object({
    name: z.string().optional(),
    coordinates: z.object({
      latitude: z.number().optional(),
      longitude: z.number().optional()
    }).optional()
  }).optional(),
  tags: z.array(z.string()).optional(),
  favorite: z.boolean().optional(),
  mood: z.nativeEnum(MoodEnum).optional(),
  notes: z.string().optional()
};

export const memorySchema = z.object({
  body: z.object({
    ...lifeEntryBase,
    description: z.string().optional(),
    weather: z.nativeEnum(WeatherEnum).optional(),
    relatedEvent: z.string().optional(),
    visibility: z.enum(['Public', 'Private', 'Family']).optional(),
    aiMetadata: z.object({
      summary: z.string().nullable(),
      keywords: z.array(z.string()).nullable(),
      emotion: z.string().nullable(),
      importance: z.number().nullable()
    }).optional(),
    searchText: z.string().optional()
  })
});

export const albumSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    coverImage: z.string().optional(),
    attachments: z.array(z.string()).optional(),
    people: z.array(z.string()).optional(),
    favorite: z.boolean().optional(),
    memoryIds: z.array(z.string()).optional(),
    location: z.string().optional(),
    startDate: z.string().or(z.date()).optional(),
    endDate: z.string().or(z.date()).optional(),
    tags: z.array(z.string()).optional()
  })
});

export const journalSchema = z.object({
  body: z.object({
    ...lifeEntryBase,
    content: z.string().min(1)
  })
});

export const achievementSchema = z.object({
  body: z.object({
    ...lifeEntryBase,
    description: z.string().optional(),
    category: z.string().min(1),
    importance: z.number().optional(),
    certificate: z.string().optional(),
    relatedProject: z.string().optional()
  })
});

export const quoteSchema = z.object({
  body: z.object({
    text: z.string().min(1),
    author: z.string().optional(),
    source: z.string().optional(),
    category: z.string().optional(),
    favorite: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
    language: z.string().optional(),
    isOwnQuote: z.boolean().optional()
  })
});

export const reflectionSchema = z.object({
  body: z.object({
    ...lifeEntryBase,
    content: z.string().min(1),
    relatedMemory: z.string().optional(),
    relatedAchievement: z.string().optional(),
    relatedEvent: z.string().optional(),
    relatedPerson: z.string().optional()
  })
});
