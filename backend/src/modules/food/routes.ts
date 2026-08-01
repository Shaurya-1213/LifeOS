import { Router } from 'express';
import { authenticate } from '../../core/auth/auth';
import { validateRequest } from '../../middleware/validate';
import {
  cuisineSchema,
  foodItemSchema,
  foodExperienceSchema
} from './validation/schemas';
import {
  CuisineController,
  FoodItemController,
  FoodExperienceController,
  FoodDashboardController,
  FoodAnalyticsController
} from './controllers/food.controller';
import {
  CuisineService,
  FoodItemService,
  FoodExperienceService,
  FoodDashboardService,
  FoodAnalyticsService,
  FoodTimelineProvider
} from './services/food.service';
import {
  CuisineRepository,
  FoodItemRepository,
  FoodExperienceRepository
} from './repositories/food.repository';
import { TimelineAggregationService } from '../../shared/services/TimelineAggregationService';

import { FoodSearchProvider } from './services/FoodSearchProvider';
import { EntityRegistry } from '../../shared/services/EntityRegistry';

const router = Router();

const foodSearchProvider = new FoodSearchProvider();
EntityRegistry.getInstance().registerSearchProvider('Food', foodSearchProvider);

const cuisineRepo = new CuisineRepository();
const foodRepo = new FoodItemRepository();
const experienceRepo = new FoodExperienceRepository();

const timelineService = new TimelineAggregationService();
timelineService.registerProvider(new FoodTimelineProvider(foodRepo, experienceRepo));

const cuisineService = new CuisineService(cuisineRepo);
const foodService = new FoodItemService(foodRepo);
const experienceService = new FoodExperienceService(experienceRepo);

const analyticsService = new FoodAnalyticsService(foodRepo, experienceRepo);
const dashboardService = new FoodDashboardService(foodRepo, experienceRepo, timelineService);

const cuisineController = new CuisineController(cuisineService);
const foodController = new FoodItemController(foodService);
const experienceController = new FoodExperienceController(experienceService);
const dashboardController = new FoodDashboardController(dashboardService);
const analyticsController = new FoodAnalyticsController(analyticsService);

router.use(authenticate);

// Dashboard & Analytics
router.get('/dashboard', dashboardController.getDashboardSummary);
router.get('/analytics', analyticsController.getAnalytics);

// Cuisine
router.post('/cuisine', validateRequest(cuisineSchema), cuisineController.create);
router.get('/cuisine', cuisineController.getAll);
router.put('/cuisine/:id', validateRequest(cuisineSchema), cuisineController.update);
router.delete('/cuisine/:id', cuisineController.delete);

// FoodItem
router.post('/item', validateRequest(foodItemSchema), foodController.create);
router.get('/item', foodController.getAll);
router.get('/item/:id', foodController.getById);
router.put('/item/:id', validateRequest(foodItemSchema), foodController.update);
router.delete('/item/:id', foodController.delete);

// FoodExperience
router.post('/experience', validateRequest(foodExperienceSchema), experienceController.create);
router.get('/experience', experienceController.getAll);
router.get('/experience/:id', experienceController.getById);
router.put('/experience/:id', validateRequest(foodExperienceSchema), experienceController.update);
router.delete('/experience/:id', experienceController.delete);

export default router;
