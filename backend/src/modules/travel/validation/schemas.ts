import { z } from 'zod';
import { PlaceType, TripStatus } from '../../../shared/constants/TravelEnums';

const geoLocationSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
  altitude: z.number().optional(),
  accuracy: z.number().optional(),
  timestamp: z.string().or(z.date()).optional()
});

export const placeSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    type: z.nativeEnum(PlaceType),
    country: z.string().optional(),
    state: z.string().optional(),
    city: z.string().optional(),
    address: z.string().optional(),
    geoLocation: geoLocationSchema.optional(),
    website: z.string().optional(),
    phone: z.string().optional(),
    rating: z.number().optional(),
    coverImage: z.string().optional(),
    attachments: z.array(z.string()).optional(),
    notes: z.string().optional(),
    tags: z.array(z.string()).optional(),
    favorite: z.boolean().optional(),
    openingHours: z.string().optional(),
    entryFee: z.number().optional(),
    contact: z.string().optional(),
    averageRating: z.number().optional(),
    reviews: z.array(z.string()).optional()
  })
});

const travelCompanionSchema = z.object({
  person: z.string(),
  role: z.string().optional(),
  notes: z.string().optional()
});

export const tripSchema = z.object({
  body: z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    startDate: z.string().or(z.date()).optional(),
    endDate: z.string().or(z.date()).optional(),
    status: z.nativeEnum(TripStatus).optional(),
    places: z.array(z.string()).optional(),
    travelCompanions: z.array(travelCompanionSchema).optional(),
    estimatedBudget: z.number().optional(),
    actualExpense: z.number().optional(),
    currency: z.string().optional(),
    expenses: z.array(z.string()).optional(),
    memories: z.array(z.string()).optional(),
    attachments: z.array(z.string()).optional(),
    coverImage: z.string().optional(),
    favorite: z.boolean().optional(),
    notes: z.string().optional(),
    aiMetadata: z.object({
      summary: z.string().nullable(),
      highlights: z.array(z.string()).nullable(),
      keywords: z.array(z.string()).nullable(),
      recommendations: z.array(z.string()).nullable(),
      importance: z.number().nullable()
    }).optional()
  })
});

export const bucketPlaceSchema = z.object({
  body: z.object({
    place: z.string(),
    priority: z.number().optional(),
    reason: z.string().optional(),
    plannedYear: z.number().optional(),
    visited: z.boolean().optional(),
    dreamLevel: z.number().optional(),
    completedDate: z.string().or(z.date()).optional()
  })
});

export const visitedPlaceSchema = z.object({
  body: z.object({
    place: z.string(),
    visitDate: z.string().or(z.date()),
    rating: z.number().optional(),
    review: z.string().optional(),
    favorite: z.boolean().optional(),
    photos: z.array(z.string()).optional(),
    people: z.array(z.string()).optional(),
    expenses: z.array(z.string()).optional(),
    memories: z.array(z.string()).optional(),
    visitCount: z.number().optional()
  })
});

export const itinerarySchema = z.object({
  body: z.object({
    trip: z.string(),
    day: z.number(),
    title: z.string().min(1),
    startTime: z.string().or(z.date()).optional(),
    endTime: z.string().or(z.date()).optional(),
    place: z.string().optional(),
    activities: z.array(z.string()).optional(),
    notes: z.string().optional()
  })
});
