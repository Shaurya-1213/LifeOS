import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { MediaType, MediaStatus } from '../../../shared/constants/EntertainmentEnums';

export interface ICreator {
  name: string;
  role?: string;
  website?: string;
  country?: string;
}

const creatorSchema = new Schema<ICreator>({
  name: { type: String, required: true },
  role: { type: String, required: false },
  website: { type: String, required: false },
  country: { type: String, required: false }
}, { _id: false });

export interface IProgress {
  current: number;
  total: number;
  percentage: number;
  lastUpdated?: Date;
}

const progressSchema = new Schema<IProgress>({
  current: { type: Number, required: true, default: 0 },
  total: { type: Number, required: true, default: 0 },
  percentage: { type: Number, required: true, default: 0 },
  lastUpdated: { type: Date, required: false }
}, { _id: false });

export interface IReview {
  rating: number; // e.g. 1-10
  review?: string;
  favoriteMoment?: string;
  wouldRecommend?: boolean;
  rewatch?: boolean;
}

const reviewSchema = new Schema<IReview>({
  rating: { type: Number, required: true },
  review: { type: String, required: false },
  favoriteMoment: { type: String, required: false },
  wouldRecommend: { type: Boolean, required: false },
  rewatch: { type: Boolean, required: false }
}, { _id: false });

export interface IEntertainmentAIMetadata {
  summary?: string;
  keywords?: string[];
  recommendationScore?: number;
  mood?: string;
  relatedMedia?: mongoose.Types.ObjectId[]; // ref MediaItem
  moodTags?: string[];
  themes?: string[];
  similarTitles?: string[];
  recommendationReason?: string;
}

const entertainmentAIMetadataSchema = new Schema<IEntertainmentAIMetadata>({
  summary: { type: String, required: false },
  keywords: [{ type: String }],
  recommendationScore: { type: Number, required: false },
  mood: { type: String, required: false },
  relatedMedia: [{ type: Schema.Types.ObjectId, ref: 'MediaItem' }],
  moodTags: [{ type: String }],
  themes: [{ type: String }],
  similarTitles: [{ type: String }],
  recommendationReason: { type: String, required: false }
}, { _id: false });

export interface IMediaItem extends IBaseModel {
  workspaceId?: string;
  title: string;
  mediaType: MediaType;
  genre?: mongoose.Types.ObjectId[]; // ref Genre
  status: MediaStatus;
  language?: string;
  releaseYear?: number;
  rating?: number; // global/public rating
  personalReview?: IReview;
  favorite: boolean;
  coverImage?: string;
  attachments?: mongoose.Types.ObjectId[]; // ref Attachment
  notes?: string;
  startedDate?: Date;
  completedDate?: Date;
  lastAccessed?: Date;
  rewatchCount: number;
  platform?: mongoose.Types.ObjectId[]; // ref Platform
  duration?: number; // total duration in minutes/hours
  creator?: ICreator[];
  studio?: string;
  episodes?: number;
  chapters?: number;
  progress?: IProgress;
  completed: boolean;
  tags?: string[];
  collectionId?: mongoose.Types.ObjectId; // Prep for future Collections
  aiMetadata?: IEntertainmentAIMetadata;
  searchText?: string;
}

const mediaItemSchema = new Schema<IMediaItem>({
  workspaceId: { type: String, required: false },
  title: { type: String, required: true },
  mediaType: { type: String, enum: Object.values(MediaType), required: true },
  genre: [{ type: Schema.Types.ObjectId, ref: 'Genre' }],
  status: { type: String, enum: Object.values(MediaStatus), default: MediaStatus.Planned },
  language: { type: String, required: false },
  releaseYear: { type: Number, required: false },
  rating: { type: Number, required: false },
  personalReview: { type: reviewSchema, required: false },
  favorite: { type: Boolean, default: false },
  coverImage: { type: String, required: false },
  attachments: [{ type: Schema.Types.ObjectId, ref: 'Attachment' }],
  notes: { type: String, required: false },
  startedDate: { type: Date, required: false },
  completedDate: { type: Date, required: false },
  lastAccessed: { type: Date, required: false },
  rewatchCount: { type: Number, default: 0 },
  platform: [{ type: Schema.Types.ObjectId, ref: 'Platform' }],
  duration: { type: Number, required: false },
  creator: [{ type: creatorSchema }],
  studio: { type: String, required: false },
  episodes: { type: Number, required: false },
  chapters: { type: Number, required: false },
  progress: { type: progressSchema, required: false },
  completed: { type: Boolean, default: false },
  tags: [{ type: String }],
  collectionId: { type: Schema.Types.ObjectId, required: false },
  aiMetadata: { type: entertainmentAIMetadataSchema, required: false },
  searchText: { type: String, required: false }
});

applyBaseSchema(mediaItemSchema);

mediaItemSchema.pre('save', function(next: any) {
  const doc = this as any;
  const parts = [
    doc.title,
    doc.notes,
    doc.studio,
    ...(doc.creator?.map((c: any) => c.name) || []),
    ...(doc.tags || []),
    ...(doc.aiMetadata?.keywords || [])
  ].filter(Boolean);
  
  doc.searchText = parts.join(' ').toLowerCase();
  next();
});

creatorSchema.index({ workspaceId: 1 });
creatorSchema.index({ status: 1 });

export const MediaItem = mongoose.model<IMediaItem>('MediaItem', mediaItemSchema);
