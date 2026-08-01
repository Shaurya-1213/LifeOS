import { Router } from 'express';
import { authenticate } from '../../core/auth/auth';
import { validateRequest } from '../../middleware/validate';
import {
  genreSchema,
  platformSchema,
  mediaItemSchema
} from './validation/schemas';
import {
  GenreController,
  PlatformController,
  MediaItemController,
  EntertainmentDashboardController,
  EntertainmentAnalyticsController
} from './controllers/entertainment.controller';
import {
  GenreService,
  PlatformService,
  MediaItemService,
  EntertainmentDashboardService,
  EntertainmentAnalyticsService,
  EntertainmentTimelineProvider
} from './services/entertainment.service';
import {
  GenreRepository,
  PlatformRepository,
  MediaItemRepository
} from './repositories/entertainment.repository';
import { TimelineAggregationService } from '../../shared/services/TimelineAggregationService';

import { EntertainmentSearchProvider } from './services/EntertainmentSearchProvider';
import { EntityRegistry } from '../../shared/services/EntityRegistry';

const router = Router();

const entertainmentSearchProvider = new EntertainmentSearchProvider();
EntityRegistry.getInstance().registerSearchProvider('Entertainment', entertainmentSearchProvider);

const genreRepo = new GenreRepository();
const platformRepo = new PlatformRepository();
const mediaRepo = new MediaItemRepository();

const timelineService = new TimelineAggregationService();
timelineService.registerProvider(new EntertainmentTimelineProvider(mediaRepo));

const genreService = new GenreService(genreRepo);
const platformService = new PlatformService(platformRepo);
const mediaService = new MediaItemService(mediaRepo);

const analyticsService = new EntertainmentAnalyticsService(mediaRepo);
const dashboardService = new EntertainmentDashboardService(mediaRepo, timelineService, analyticsService);

const genreController = new GenreController(genreService);
const platformController = new PlatformController(platformService);
const mediaController = new MediaItemController(mediaService);
const dashboardController = new EntertainmentDashboardController(dashboardService);
const analyticsController = new EntertainmentAnalyticsController(analyticsService);

router.use(authenticate);

// Dashboard & Analytics
router.get('/dashboard', dashboardController.getDashboardSummary);
router.get('/analytics', analyticsController.getAnalytics);

// Genre
router.post('/genre', validateRequest(genreSchema), genreController.create);
router.get('/genre', genreController.getAll);
router.put('/genre/:id', validateRequest(genreSchema), genreController.update);
router.delete('/genre/:id', genreController.delete);

// Platform
router.post('/platform', validateRequest(platformSchema), platformController.create);
router.get('/platform', platformController.getAll);
router.put('/platform/:id', validateRequest(platformSchema), platformController.update);
router.delete('/platform/:id', platformController.delete);

// MediaItem
router.post('/media', validateRequest(mediaItemSchema), mediaController.create);
router.get('/media', mediaController.getAll);
router.get('/media/:id', mediaController.getById);
router.put('/media/:id', validateRequest(mediaItemSchema), mediaController.update);
router.delete('/media/:id', mediaController.delete);

export default router;
