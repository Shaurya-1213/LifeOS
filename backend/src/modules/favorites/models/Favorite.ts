import mongoose, { Schema } from 'mongoose';
import { applyBaseSchema, IBaseModel } from '../../../shared/models/BaseModel';

export interface IFavorite extends IBaseModel {
  entityType: string;
  entityId: string;
  title: string;
  subtitle?: string;
  metadata?: {
    navigation?: {
      stack?: string;
      screen?: string;
      params?: any;
      entityType?: string;
      entityId?: string;
    };
    [key: string]: any;
  };
}

const FavoriteSchema = new Schema<IFavorite>(
  {
    entityType: { type: String, required: true, index: true },
    entityId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: false },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  {
    timestamps: true,
  }
);

applyBaseSchema(FavoriteSchema);

// Compound unique index ensuring one favorite entry per user, workspace, and entity
FavoriteSchema.index(
  { userId: 1, workspaceId: 1, entityType: 1, entityId: 1 },
  { unique: true }
);

export const FavoriteModel = mongoose.model<IFavorite>('Favorite', FavoriteSchema);
