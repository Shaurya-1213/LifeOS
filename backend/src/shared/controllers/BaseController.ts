import { Request, Response } from 'express';
import { IBaseModel } from '../models/BaseModel';
import { BaseService } from '../services/BaseService';
import { sendResponse } from '../../utils/response';
import { AuthRequest } from '../../core/auth/auth';

export class BaseController<T extends IBaseModel> {
  constructor(protected readonly service: BaseService<T>) {}

  create = async (req: AuthRequest, res: Response) => {
    try {
      const data = { ...req.body, userId: req.user?.id, createdBy: req.user?.id, updatedBy: req.user?.id };
      const doc = await this.service.create(data);
      return sendResponse({ res, status: 201, message: 'Created successfully', data: doc });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  getAll = async (req: Request, res: Response) => {
    try {
      const docs = await this.service.getAll(req.query);
      return sendResponse({ res, message: 'Fetched successfully', data: docs });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  getById = async (req: Request, res: Response) => {
    try {
      const doc = await this.service.getById(req.params.id as string);
      if (!doc) return sendResponse({ res, status: 404, success: false, message: 'Not found' });
      return sendResponse({ res, message: 'Fetched successfully', data: doc });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  update = async (req: AuthRequest, res: Response) => {
    try {
      const data = { ...req.body, updatedBy: req.user?.id };
      const doc = await this.service.update(req.params.id as string, data);
      if (!doc) return sendResponse({ res, status: 404, success: false, message: 'Not found' });
      return sendResponse({ res, message: 'Updated successfully', data: doc });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  delete = async (req: AuthRequest, res: Response) => {
    try {
      const doc = await this.service.delete(req.params.id as string, req.user?.id);
      if (!doc) return sendResponse({ res, status: 404, success: false, message: 'Not found' });
      return sendResponse({ res, message: 'Deleted successfully', data: doc });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
