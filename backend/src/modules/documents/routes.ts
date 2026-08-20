import { Router } from 'express';
import { requireAuth } from '../../core/auth/auth';
import { validateRequest } from '../../middleware/validate';
import {
  documentCategorySchema,
  documentTagSchema,
  documentSchema,
  documentVersionSchema
} from './validation/schemas';
import {
  DocumentCategoryController,
  DocumentTagController,
  DocumentController,
  DocumentVersionController,
  DocumentDashboardController,
  DocumentAnalyticsController
} from './controllers/document.controller';
import {
  DocumentCategoryService,
  DocumentTagService,
  DocumentService,
  DocumentVersionService,
  DocumentDashboardService,
  DocumentAnalyticsService,
  DocumentTimelineProvider
} from './services/document.service';
import {
  DocumentRepository,
  DocumentVersionRepository,
  DocumentCategoryRepository,
  DocumentTagRepository
} from './repositories/document.repository';
import { TimelineAggregationService } from '../../shared/services/TimelineAggregationService';

import { DocumentsSearchProvider } from './services/DocumentsSearchProvider';
import { EntityRegistry } from '../../shared/services/EntityRegistry';

const router = Router();

const documentsSearchProvider = new DocumentsSearchProvider();
EntityRegistry.getInstance().registerSearchProvider('Documents', documentsSearchProvider);

const docRepo = new DocumentRepository();
const versionRepo = new DocumentVersionRepository();
const catRepo = new DocumentCategoryRepository();
const tagRepo = new DocumentTagRepository();

const timelineService = new TimelineAggregationService();
timelineService.registerProvider(new DocumentTimelineProvider(docRepo, versionRepo));

const catService = new DocumentCategoryService(catRepo);
const tagService = new DocumentTagService(tagRepo);
const docService = new DocumentService(docRepo);
const versionService = new DocumentVersionService(versionRepo);

const dashboardService = new DocumentDashboardService(docRepo, catRepo, timelineService);
const analyticsService = new DocumentAnalyticsService(docRepo, catRepo, versionRepo);

const catController = new DocumentCategoryController(catService);
const tagController = new DocumentTagController(tagService);
const docController = new DocumentController(docService);
const versionController = new DocumentVersionController(versionService);
const dashboardController = new DocumentDashboardController(dashboardService);
const analyticsController = new DocumentAnalyticsController(analyticsService);

router.use(requireAuth);

// Dashboard & Analytics
router.get('/dashboard', dashboardController.getDashboardSummary);
router.get('/analytics', analyticsController.getAnalytics);

// Category
router.post('/category', validateRequest(documentCategorySchema), catController.create);
router.get('/category', catController.getAll);
router.put('/category/:id', validateRequest(documentCategorySchema), catController.update);
router.delete('/category/:id', catController.delete);

// Tag
router.post('/tag', validateRequest(documentTagSchema), tagController.create);
router.get('/tag', tagController.getAll);
router.put('/tag/:id', validateRequest(documentTagSchema), tagController.update);
router.delete('/tag/:id', tagController.delete);

// Document
router.post('/', validateRequest(documentSchema), docController.create);
router.get('/', docController.getAll);
router.get('/:id', docController.getById);
router.put('/:id', validateRequest(documentSchema), docController.update);
router.delete('/:id', docController.delete);

router.post('/documents', validateRequest(documentSchema), docController.create);
router.get('/documents', docController.getAll);
router.get('/documents/:id', docController.getById);
router.put('/documents/:id', validateRequest(documentSchema), docController.update);
router.delete('/documents/:id', docController.delete);

router.post('/document', validateRequest(documentSchema), docController.create);
router.get('/document', docController.getAll);
router.get('/document/:id', docController.getById);
router.put('/document/:id', validateRequest(documentSchema), docController.update);
router.delete('/document/:id', docController.delete);

// Document Version
router.post('/version', validateRequest(documentVersionSchema), versionController.create);
router.get('/version', versionController.getAll);
router.get('/version/:id', versionController.getById);
router.put('/version/:id', validateRequest(documentVersionSchema), versionController.update);
router.delete('/version/:id', versionController.delete);

export default router;
