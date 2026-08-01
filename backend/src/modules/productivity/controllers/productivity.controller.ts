import { Request, Response } from 'express';
import { BaseController } from '../../../shared/controllers/BaseController';
import { AuthRequest } from '../../../core/auth/auth';
import { sendResponse } from '../../../utils/response';
import { routineService } from '../services/RoutineService';
import { taskService } from '../services/TaskService';
import { eventService } from '../services/EventService';
import { birthdayService } from '../services/BirthdayService';
import { productivityAnalyticsService } from '../services/ProductivityAnalyticsService';

export const routineController = new BaseController(routineService);
export const taskController = new BaseController(taskService);
export const eventController = new BaseController(eventService);
export const birthdayController = new BaseController(birthdayService);

export const getDashboardSummary = async (req: AuthRequest, res: Response) => {
  try {
    const summary = await productivityAnalyticsService.getDashboardSummary(req.user?.id!);
    return sendResponse({ res, message: 'Fetched summary successfully', data: summary });
  } catch (error: any) {
    return sendResponse({ res, status: 500, success: false, message: error.message });
  }
};
