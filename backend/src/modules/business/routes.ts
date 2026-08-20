import { Router } from 'express';
import { requireAuth } from '../../core/auth/auth';
import { validateRequest } from '../../middleware/validate';
import {
  companySchema,
  projectSchema,
  businessIdeaSchema,
  clientSchema,
  meetingSchema
} from './validation/schemas';
import {
  CompanyController,
  ProjectController,
  BusinessIdeaController,
  ClientController,
  MeetingController,
  BusinessDashboardController,
  BusinessAnalyticsController
} from './controllers/business.controller';
import {
  CompanyService,
  ProjectService,
  BusinessIdeaService,
  ClientService,
  MeetingService,
  BusinessDashboardService,
  BusinessAnalyticsService,
  BusinessTimelineProvider
} from './services/business.service';
import {
  CompanyRepository,
  ProjectRepository,
  BusinessIdeaRepository,
  ClientRepository,
  MeetingRepository
} from './repositories/business.repository';
import { TimelineAggregationService } from '../../shared/services/TimelineAggregationService';

import { BusinessSearchProvider } from './services/BusinessSearchProvider';
import { EntityRegistry } from '../../shared/services/EntityRegistry';

const router = Router();

const businessSearchProvider = new BusinessSearchProvider();
EntityRegistry.getInstance().registerSearchProvider('Business', businessSearchProvider);

const compRepo = new CompanyRepository();
const projRepo = new ProjectRepository();
const ideaRepo = new BusinessIdeaRepository();
const clientRepo = new ClientRepository();
const meetRepo = new MeetingRepository();

const timelineService = new TimelineAggregationService();
timelineService.registerProvider(new BusinessTimelineProvider(
  compRepo, projRepo, ideaRepo, meetRepo, clientRepo
));

const compService = new CompanyService(compRepo);
const projService = new ProjectService(projRepo);
const ideaService = new BusinessIdeaService(ideaRepo);
const clientService = new ClientService(clientRepo);
const meetService = new MeetingService(meetRepo);

const analyticsService = new BusinessAnalyticsService(compRepo, projRepo, ideaRepo, clientRepo, meetRepo);
const dashboardService = new BusinessDashboardService(compRepo, projRepo, meetRepo, ideaRepo, timelineService, analyticsService);

const compController = new CompanyController(compService);
const projController = new ProjectController(projService);
const ideaController = new BusinessIdeaController(ideaService);
const clientController = new ClientController(clientService);
const meetController = new MeetingController(meetService);
const dashboardController = new BusinessDashboardController(dashboardService);
const analyticsController = new BusinessAnalyticsController(analyticsService);

router.use(requireAuth);

// Dashboard & Analytics
router.get('/dashboard', dashboardController.getDashboardSummary);
router.get('/analytics', analyticsController.getAnalytics);

// Company
router.post('/company', validateRequest(companySchema), compController.create);
router.get('/company', compController.getAll);
router.get('/company/:id', compController.getById);
router.put('/company/:id', validateRequest(companySchema), compController.update);
router.delete('/company/:id', compController.delete);

// Project
router.post('/project', validateRequest(projectSchema), projController.create);
router.get('/project', projController.getAll);
router.get('/project/:id', projController.getById);
router.put('/project/:id', validateRequest(projectSchema), projController.update);
router.delete('/project/:id', projController.delete);

// Idea
router.post('/idea', validateRequest(businessIdeaSchema), ideaController.create);
router.get('/idea', ideaController.getAll);
router.get('/idea/:id', ideaController.getById);
router.put('/idea/:id', validateRequest(businessIdeaSchema), ideaController.update);
router.delete('/idea/:id', ideaController.delete);

router.post('/ideas', validateRequest(businessIdeaSchema), ideaController.create);
router.get('/ideas', ideaController.getAll);
router.get('/ideas/:id', ideaController.getById);
router.put('/ideas/:id', validateRequest(businessIdeaSchema), ideaController.update);
router.delete('/ideas/:id', ideaController.delete);

// Client
router.post('/client', validateRequest(clientSchema), clientController.create);
router.get('/client', clientController.getAll);
router.get('/client/:id', clientController.getById);
router.put('/client/:id', validateRequest(clientSchema), clientController.update);
router.delete('/client/:id', clientController.delete);

// Meeting
router.post('/meeting', validateRequest(meetingSchema), meetController.create);
router.get('/meeting', meetController.getAll);
router.get('/meeting/:id', meetController.getById);
router.put('/meeting/:id', validateRequest(meetingSchema), meetController.update);
router.delete('/meeting/:id', meetController.delete);

export default router;
