import mongoose, { Document, Schema } from 'mongoose';

export interface ISearchStatistics extends Document {
  query: string;
  normalizedQuery: string;
  providerCount: number;
  clickedResult?: string;
  clickPosition?: number;
  strategy: string;
  cacheHit: boolean;
  executionTime: number;
  resultCount: number;
  timestamp: Date;
  userId: string;
}

const SearchStatisticsSchema = new Schema<ISearchStatistics>(
  {
    query: { type: String, required: true },
    normalizedQuery: { type: String, required: true },
    providerCount: { type: Number, required: true },
    clickedResult: { type: String },
    clickPosition: { type: Number },
    strategy: { type: String, required: true },
    cacheHit: { type: Boolean, default: false },
    executionTime: { type: Number, required: true },
    resultCount: { type: Number, required: true },
    timestamp: { type: Date, default: Date.now },
    userId: { type: String, required: true },
  },
  { timestamps: false }
);

SearchStatisticsSchema.index({ userId: 1 });

export const SearchStatisticsModel = mongoose.model<ISearchStatistics>('SearchStatistics', SearchStatisticsSchema);
