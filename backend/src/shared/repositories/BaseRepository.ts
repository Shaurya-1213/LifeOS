import mongoose, { Model, UpdateQuery } from 'mongoose';
import { IBaseModel } from '../models/BaseModel';

export class BaseRepository<T extends IBaseModel> {
  constructor(protected readonly model: Model<T>) {}

  async create(data: Partial<T>): Promise<T> {
    return this.model.create(data);
  }

  async findById(id: string): Promise<T | null> {
    return this.model.findById(id);
  }

  async findOne(filter: any): Promise<T | null> {
    return this.model.findOne(filter);
  }

  async findAll(filter: any = {}): Promise<T[]> {
    return this.model.find(filter).limit(100);
  }

  async findWithLimit(filter: any, limit: number): Promise<T[]> {
    const safeLimit = Math.max(1, Math.min(limit || 50, 100));
    return this.model.find(filter).limit(safeLimit);
  }

  async findWithPagination(filter: any = {}, options: { limit?: number; skip?: number; sort?: any } = {}): Promise<T[]> {
    const limit = Math.max(1, Math.min(options.limit || 50, 100));
    const skip = Math.max(0, options.skip || 0);
    const sort = options.sort || { createdAt: -1 };
    return this.model.find(filter).sort(sort).skip(skip).limit(limit);
  }

  async count(filter: any = {}): Promise<number> {
    return this.model.countDocuments(filter);
  }

  async updateById(id: string, update: UpdateQuery<T>): Promise<T | null> {
    return this.model.findByIdAndUpdate(id, update, { new: true });
  }

  async softDelete(id: string, deletedBy?: string): Promise<T | null> {
    return this.model.findByIdAndUpdate(
      id,
      { 
        isDeleted: true, 
        deletedAt: new Date(),
        ...(deletedBy && { updatedBy: deletedBy }) 
      } as UpdateQuery<T>,
      { new: true }
    );
  }

  async archive(id: string, userId?: string): Promise<T | null> {
    return this.model.findByIdAndUpdate(
      id,
      {
        isArchived: true,
        archivedAt: new Date(),
        ...(userId && { updatedBy: userId })
      } as UpdateQuery<T>,
      { new: true }
    );
  }

  async restore(id: string, userId?: string): Promise<T | null> {
    return this.model.findByIdAndUpdate(
      id,
      {
        isDeleted: false,
        deletedAt: null,
        isArchived: false,
        archivedAt: null,
        ...(userId && { updatedBy: userId })
      } as UpdateQuery<T>,
      { new: true }
    );
  }

  async hardDelete(id: string): Promise<T | null> {
    return this.model.findByIdAndDelete(id);
  }
}
