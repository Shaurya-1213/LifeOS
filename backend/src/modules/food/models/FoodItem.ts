import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { FoodCategory, PriceRange, FoodStatus } from '../../../shared/constants/FoodEnums';

export interface IReview {
  rating: number; // e.g. 1-10
  review?: string;
  favoriteDish?: string;
  wouldRecommend?: boolean;
}

const reviewSchema = new Schema<IReview>({
  rating: { type: Number, required: true },
  review: { type: String, required: false },
  favoriteDish: { type: String, required: false },
  wouldRecommend: { type: Boolean, required: false }
}, { _id: false });

export interface IFoodAIMetadata {
  preferredCuisine?: string;
  preferredSpiceLevel?: string;
  favoriteFlavorProfile?: string;
  recommendations?: string[];
  similarFoods?: mongoose.Types.ObjectId[]; // ref FoodItem
  summary?: string;
  keywords?: string[];
}

const foodAIMetadataSchema = new Schema<IFoodAIMetadata>({
  preferredCuisine: { type: String, required: false },
  preferredSpiceLevel: { type: String, required: false },
  favoriteFlavorProfile: { type: String, required: false },
  recommendations: [{ type: String }],
  similarFoods: [{ type: Schema.Types.ObjectId, ref: 'FoodItem' }],
  summary: { type: String, required: false },
  keywords: [{ type: String }]
}, { _id: false });

export interface IVisitHistory {
  visitDate: Date;
  people?: mongoose.Types.ObjectId[]; // ref Person
  photos?: mongoose.Types.ObjectId[]; // ref Attachment
  rating?: number;
  notes?: string;
  expenses?: mongoose.Types.ObjectId[]; // ref Transaction (Finance)
  memories?: mongoose.Types.ObjectId[]; // ref Memory
}

const visitHistorySchema = new Schema<IVisitHistory>({
  visitDate: { type: Date, required: true },
  people: [{ type: Schema.Types.ObjectId, ref: 'Person' }],
  photos: [{ type: Schema.Types.ObjectId, ref: 'Attachment' }],
  rating: { type: Number, required: false },
  notes: { type: String, required: false },
  expenses: [{ type: Schema.Types.ObjectId }],
  memories: [{ type: Schema.Types.ObjectId, ref: 'Memory' }]
}, { _id: false });

export interface IFavoriteDish {
  name: string;
  rating?: number;
  notes?: string;
}

const favoriteDishSchema = new Schema<IFavoriteDish>({
  name: { type: String, required: true },
  rating: { type: Number, required: false },
  notes: { type: String, required: false }
}, { _id: false });

export interface IFoodItem extends IBaseModel {
  workspaceId?: string;
  name: string;
  category: FoodCategory;
  cuisine?: mongoose.Types.ObjectId; // ref Cuisine
  status: FoodStatus;
  priceRange?: PriceRange;
  favorite: boolean;
  rating?: number;
  review?: IReview;
  photos?: mongoose.Types.ObjectId[]; // ref Attachment
  place?: mongoose.Types.ObjectId; // ref Place
  visitHistory?: IVisitHistory[];
  favoriteDishes?: IFavoriteDish[];
  vegetarian: boolean;
  vegan: boolean;
  containsEgg: boolean;
  spiceLevel?: string;
  averagePrice?: number;
  tags?: string[];
  notes?: string;
  aiMetadata?: IFoodAIMetadata;
  searchText?: string;
}

const foodItemSchema = new Schema<IFoodItem>({
  workspaceId: { type: String, required: false },
  name: { type: String, required: true },
  category: { type: String, enum: Object.values(FoodCategory), required: true },
  cuisine: { type: Schema.Types.ObjectId, ref: 'Cuisine', required: false },
  status: { type: String, enum: Object.values(FoodStatus), default: FoodStatus.Wishlist },
  priceRange: { type: String, enum: Object.values(PriceRange), required: false },
  favorite: { type: Boolean, default: false },
  rating: { type: Number, required: false },
  review: { type: reviewSchema, required: false },
  photos: [{ type: Schema.Types.ObjectId, ref: 'Attachment' }],
  place: { type: Schema.Types.ObjectId, ref: 'Place', required: false },
  visitHistory: [{ type: visitHistorySchema }],
  favoriteDishes: [{ type: favoriteDishSchema }],
  vegetarian: { type: Boolean, default: false },
  vegan: { type: Boolean, default: false },
  containsEgg: { type: Boolean, default: false },
  spiceLevel: { type: String, required: false },
  averagePrice: { type: Number, required: false },
  tags: [{ type: String }],
  notes: { type: String, required: false },
  aiMetadata: { type: foodAIMetadataSchema, required: false },
  searchText: { type: String, required: false }
});

applyBaseSchema(foodItemSchema);

foodItemSchema.pre('save', function(next: any) {
  const doc = this as any;
  const parts = [
    doc.name,
    doc.category,
    doc.status,
    doc.notes,
    ...(doc.tags || []),
    ...(doc.favoriteDishes?.map((d: any) => d.name) || []),
    ...(doc.aiMetadata?.keywords || [])
  ].filter(Boolean);
  
  doc.searchText = parts.join(' ').toLowerCase();
  next();
});

reviewSchema.index({ workspaceId: 1 });
reviewSchema.index({ status: 1 });

export const FoodItem = mongoose.model<IFoodItem>('FoodItem', foodItemSchema);
export { reviewSchema };
