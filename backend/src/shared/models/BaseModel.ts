import { Schema, Document } from 'mongoose';

export interface IBaseModel extends Document {
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
  updatedBy?: string;
  isDeleted: boolean;
  deletedAt?: Date;
  version: number;
}

export const baseSchemaFields = {
  createdBy: { type: String, required: false },
  updatedBy: { type: String, required: false },
  isDeleted: { type: Boolean, default: false },
  deletedAt: { type: Date, required: false },
};

export const applyBaseSchema = (schema: Schema) => {
  schema.add(baseSchemaFields);
  schema.set('timestamps', true);
  schema.set('optimisticConcurrency', true);
  schema.set('versionKey', 'version');
  
  // Exclude soft-deleted documents by default on find queries
  schema.pre('find', function () {
    const filter = (this as any).getFilter();
    if (filter && filter.isDeleted === undefined) {
      (this as any).where({ isDeleted: false });
    }
  });

  schema.pre('findOne', function () {
    const filter = (this as any).getFilter();
    if (filter && filter.isDeleted === undefined) {
      (this as any).where({ isDeleted: false });
    }
  });
};
