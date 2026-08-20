import mongoose, { UpdateQuery } from 'mongoose';
import { IBaseModel } from '../models/BaseModel';
import { BaseRepository } from '../repositories/BaseRepository';

export class BaseService<T extends IBaseModel> {
  constructor(protected readonly repository: BaseRepository<T>) {}

  async create(data: Partial<T>): Promise<T> {
    return this.repository.create(data);
  }

  async getById(id: string): Promise<T | null> {
    return this.repository.findById(id);
  }

  async getAll(filter: any = {}): Promise<T[]> {
    return this.repository.findAll(filter);
  }

  async getAllWithPagination(filter: any = {}, options: { limit?: number; skip?: number; sort?: any } = {}): Promise<T[]> {
    return this.repository.findWithPagination(filter, options);
  }

  async update(id: string, update: UpdateQuery<T>): Promise<T | null> {
    return this.repository.updateById(id, update);
  }

  async delete(id: string, deletedBy?: string): Promise<T | null> {
    return this.repository.softDelete(id, deletedBy);
  }

  async archive(id: string, userId?: string): Promise<T | null> {
    return this.repository.archive(id, userId);
  }

  async restore(id: string, userId?: string): Promise<T | null> {
    return this.repository.restore(id, userId);
  }

  async hardDelete(id: string): Promise<T | null> {
    return this.repository.hardDelete(id);
  }
}
