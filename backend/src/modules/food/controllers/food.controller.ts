import { Request, Response } from 'express';
import { BaseController } from '../../../shared/controllers/BaseController';
import { sendResponse } from '../../../utils/response';
import { AuthRequest } from '../../../core/auth/auth';
import {
  CuisineService,
  FoodItemService,
  FoodExperienceService,
  FoodDashboardService,
  FoodAnalyticsService
} from '../services/food.service';
import { ICuisine } from '../models/Cuisine';
import { IFoodItem } from '../models/FoodItem';
import { IFoodExperience } from '../models/FoodExperience';

export class CuisineController extends BaseController<ICuisine> {
  constructor(protected readonly cuisineService: CuisineService) {
    super(cuisineService);
  }
}

export class FoodItemController extends BaseController<IFoodItem> {
  constructor(protected readonly foodItemService: FoodItemService) {
    super(foodItemService);
  }
}

export class FoodExperienceController extends BaseController<IFoodExperience> {
  constructor(protected readonly foodExperienceService: FoodExperienceService) {
    super(foodExperienceService);
  }
}

export class FoodDashboardController {
  constructor(private dashboardService: FoodDashboardService) {}

  getDashboardSummary = async (req: AuthRequest, res: Response) => {
    try {
      const summary = await this.dashboardService.getDashboardSummary(req.user?.id as string);
      return sendResponse({ res, message: 'Fetched successfully', data: summary });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}

export class FoodAnalyticsController {
  constructor(private analyticsService: FoodAnalyticsService) {}

  getAnalytics = async (req: AuthRequest, res: Response) => {
    try {
      const analytics = await this.analyticsService.getAnalytics(req.user?.id as string);
      return sendResponse({ res, message: 'Fetched successfully', data: analytics });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
