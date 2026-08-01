import { z } from 'zod';
import { MediaType, MediaStatus } from '../../../shared/constants/EntertainmentEnums';

export const genreSchema = z.object({
  body: z.object({
    workspaceId: z.string().optional(),
    name: z.string().min(1),
    color: z.string().min(1),
    icon: z.string().optional()
  })
});

export const platformSchema = z.object({
  body: z.object({
    workspaceId: z.string().optional(),
    name: z.string().min(1),
    logo: z.string().optional(),
    color: z.string().optional(),
    type: z.string().optional()
  })
});

const creatorSchema = z.object({
  name: z.string().min(1),
  role: z.string().optional(),
  website: z.string().optional(),
  country: z.string().optional()
});

const progressSchema = z.object({
  current: z.number().default(0),
  total: z.number().default(0),
  percentage: z.number().default(0),
  lastUpdated: z.string().or(z.date()).optional()
});

const reviewSchema = z.object({
  rating: z.number().min(0).max(10),
  review: z.string().optional(),
  favoriteMoment: z.string().optional(),
  wouldRecommend: z.boolean().optional(),
  rewatch: z.boolean().optional()
});

const entertainmentAIMetadataSchema = z.object({
  summary: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  recommendationScore: z.number().optional(),
  mood: z.string().optional(),
  relatedMedia: z.array(z.string()).optional(),
  moodTags: z.array(z.string()).optional(),
  themes: z.array(z.string()).optional(),
  similarTitles: z.array(z.string()).optional(),
  recommendationReason: z.string().optional()
});

export const mediaItemSchema = z.object({
  body: z.object({
    workspaceId: z.string().optional(),
    title: z.string().min(1),
    mediaType: z.nativeEnum(MediaType),
    genre: z.array(z.string()).optional(),
    status: z.nativeEnum(MediaStatus).optional(),
    language: z.string().optional(),
    releaseYear: z.number().optional(),
    rating: z.number().optional(),
    personalReview: reviewSchema.optional(),
    favorite: z.boolean().optional(),
    coverImage: z.string().optional(),
    attachments: z.array(z.string()).optional(),
    notes: z.string().optional(),
    startedDate: z.string().or(z.date()).optional(),
    completedDate: z.string().or(z.date()).optional(),
    lastAccessed: z.string().or(z.date()).optional(),
    rewatchCount: z.number().optional(),
    platform: z.array(z.string()).optional(),
    duration: z.number().optional(),
    creator: z.array(creatorSchema).optional(),
    studio: z.string().optional(),
    episodes: z.number().optional(),
    chapters: z.number().optional(),
    progress: progressSchema.optional(),
    completed: z.boolean().optional(),
    tags: z.array(z.string()).optional(),
    collectionId: z.string().optional(),
    aiMetadata: entertainmentAIMetadataSchema.optional()
  })
});
