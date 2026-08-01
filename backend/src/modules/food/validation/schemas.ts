import { z } from 'zod';
import { FoodCategory, PriceRange, FoodStatus } from '../../../shared/constants/FoodEnums';

export const cuisineSchema = z.object({
  body: z.object({
    workspaceId: z.string().optional(),
    name: z.string().min(1),
    country: z.string().optional(),
    color: z.string().min(1),
    icon: z.string().optional()
  })
});

const reviewSchema = z.object({
  rating: z.number().min(0).max(10),
  review: z.string().optional(),
  favoriteDish: z.string().optional(),
  wouldRecommend: z.boolean().optional()
});

const visitHistorySchema = z.object({
  visitDate: z.string().or(z.date()),
  people: z.array(z.string()).optional(),
  photos: z.array(z.string()).optional(),
  rating: z.number().optional(),
  notes: z.string().optional(),
  expenses: z.array(z.string()).optional(),
  memories: z.array(z.string()).optional()
});

const favoriteDishSchema = z.object({
  name: z.string().min(1),
  rating: z.number().optional(),
  notes: z.string().optional()
});

const foodAIMetadataSchema = z.object({
  preferredCuisine: z.string().optional(),
  preferredSpiceLevel: z.string().optional(),
  favoriteFlavorProfile: z.string().optional(),
  recommendations: z.array(z.string()).optional(),
  similarFoods: z.array(z.string()).optional(),
  summary: z.string().optional(),
  keywords: z.array(z.string()).optional()
});

export const foodItemSchema = z.object({
  body: z.object({
    workspaceId: z.string().optional(),
    name: z.string().min(1),
    category: z.nativeEnum(FoodCategory),
    cuisine: z.string().optional(),
    status: z.nativeEnum(FoodStatus).optional(),
    priceRange: z.nativeEnum(PriceRange).optional(),
    favorite: z.boolean().optional(),
    rating: z.number().optional(),
    review: reviewSchema.optional(),
    photos: z.array(z.string()).optional(),
    place: z.string().optional(),
    visitHistory: z.array(visitHistorySchema).optional(),
    favoriteDishes: z.array(favoriteDishSchema).optional(),
    vegetarian: z.boolean().optional(),
    vegan: z.boolean().optional(),
    containsEgg: z.boolean().optional(),
    spiceLevel: z.string().optional(),
    averagePrice: z.number().optional(),
    tags: z.array(z.string()).optional(),
    notes: z.string().optional(),
    aiMetadata: foodAIMetadataSchema.optional()
  })
});

export const foodExperienceSchema = z.object({
  body: z.object({
    workspaceId: z.string().optional(),
    foodItem: z.string().min(1),
    place: z.string().optional(),
    visitDate: z.string().or(z.date()),
    people: z.array(z.string()).optional(),
    photos: z.array(z.string()).optional(),
    rating: z.number().optional(),
    review: reviewSchema.optional(),
    expenses: z.array(z.string()).optional(),
    memories: z.array(z.string()).optional(),
    favorite: z.boolean().optional(),
    notes: z.string().optional()
  })
});
