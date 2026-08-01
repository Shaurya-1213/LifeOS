import { Router } from 'express';
import { authenticate } from '../../core/auth/auth';
import { validateRequest } from '../../middleware/validate';
import {
  memorySchema,
  albumSchema,
  journalSchema,
  achievementSchema,
  quoteSchema,
  reflectionSchema
} from './validation/schemas';
import {
  MemoryController,
  AlbumController,
  JournalController,
  AchievementController,
  QuoteController,
  ReflectionController,
  MemoryDashboardController
} from './controllers/memories.controller';
import {
  MemoryService,
  AlbumService,
  JournalService,
  AchievementService,
  QuoteService,
  ReflectionService,
  MemoryDashboardService,
  MemoryTimelineProvider,
  JournalTimelineProvider,
  AchievementTimelineProvider
} from './services/memories.service';
import {
  MemoryRepository,
  AlbumRepository,
  JournalRepository,
  AchievementRepository,
  QuoteRepository,
  ReflectionRepository
} from './repositories/memories.repository';
import { TimelineAggregationService } from '../../shared/services/TimelineAggregationService';

import { MemorySearchProvider } from './services/MemorySearchProvider';
import { EntityRegistry } from '../../shared/services/EntityRegistry';

const router = Router();

const memorySearchProvider = new MemorySearchProvider();
EntityRegistry.getInstance().registerSearchProvider('Memory', memorySearchProvider);

// Dependencies Setup
const memoryRepo = new MemoryRepository();
const albumRepo = new AlbumRepository();
const journalRepo = new JournalRepository();
const achievementRepo = new AchievementRepository();
const quoteRepo = new QuoteRepository();
const reflectionRepo = new ReflectionRepository();

const timelineService = new TimelineAggregationService();
timelineService.registerProvider(new MemoryTimelineProvider(memoryRepo));
timelineService.registerProvider(new JournalTimelineProvider(journalRepo));
timelineService.registerProvider(new AchievementTimelineProvider(achievementRepo));

const memoryService = new MemoryService(memoryRepo);
const albumService = new AlbumService(albumRepo);
const journalService = new JournalService(journalRepo);
const achievementService = new AchievementService(achievementRepo);
const quoteService = new QuoteService(quoteRepo);
const reflectionService = new ReflectionService(reflectionRepo);
const dashboardService = new MemoryDashboardService(
  memoryRepo,
  journalRepo,
  achievementRepo,
  quoteRepo,
  albumRepo,
  reflectionRepo,
  timelineService
);

const memoryController = new MemoryController(memoryService);
const albumController = new AlbumController(albumService);
const journalController = new JournalController(journalService);
const achievementController = new AchievementController(achievementService);
const quoteController = new QuoteController(quoteService);
const reflectionController = new ReflectionController(reflectionService);
const dashboardController = new MemoryDashboardController(dashboardService);

router.use(authenticate);

// --- Dashboard ---
router.get('/dashboard', dashboardController.getDashboardSummary);

// --- Memory ---
router.post('/memory', validateRequest(memorySchema), memoryController.create);
router.get('/memory', memoryController.getAll);
router.get('/memory/:id', memoryController.getById);
router.put('/memory/:id', validateRequest(memorySchema), memoryController.update);
router.delete('/memory/:id', memoryController.delete);

// --- Album ---
router.post('/album', validateRequest(albumSchema), albumController.create);
router.get('/album', albumController.getAll);
router.get('/album/:id', albumController.getById);
router.put('/album/:id', validateRequest(albumSchema), albumController.update);
router.delete('/album/:id', albumController.delete);

// --- Journal ---
router.post('/journal', validateRequest(journalSchema), journalController.create);
router.get('/journal', journalController.getAll);
router.get('/journal/:id', journalController.getById);
router.put('/journal/:id', validateRequest(journalSchema), journalController.update);
router.delete('/journal/:id', journalController.delete);

// --- Achievement ---
router.post('/achievement', validateRequest(achievementSchema), achievementController.create);
router.get('/achievement', achievementController.getAll);
router.get('/achievement/:id', achievementController.getById);
router.put('/achievement/:id', validateRequest(achievementSchema), achievementController.update);
router.delete('/achievement/:id', achievementController.delete);

// --- Quote ---
router.post('/quote', validateRequest(quoteSchema), quoteController.create);
router.get('/quote', quoteController.getAll);
router.get('/quote/:id', quoteController.getById);
router.put('/quote/:id', validateRequest(quoteSchema), quoteController.update);
router.delete('/quote/:id', quoteController.delete);

// --- Reflection ---
router.post('/reflection', validateRequest(reflectionSchema), reflectionController.create);
router.get('/reflection', reflectionController.getAll);
router.get('/reflection/:id', reflectionController.getById);
router.put('/reflection/:id', validateRequest(reflectionSchema), reflectionController.update);
router.delete('/reflection/:id', reflectionController.delete);

export default router;
