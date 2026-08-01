import { Router } from 'express';
import { authenticate } from '../../core/auth/auth';
import { validateRequest } from '../../middleware/validate';
import {
  placeSchema,
  tripSchema,
  bucketPlaceSchema,
  visitedPlaceSchema,
  itinerarySchema
} from './validation/schemas';
import {
  PlaceController,
  TripController,
  BucketPlaceController,
  VisitedPlaceController,
  ItineraryController,
  TravelDashboardController
} from './controllers/travel.controller';
import {
  PlaceService,
  TripService,
  BucketPlaceService,
  VisitedPlaceService,
  ItineraryService,
  TravelDashboardService,
  TravelTimelineProvider
} from './services/travel.service';
import {
  PlaceRepository,
  TripRepository,
  BucketPlaceRepository,
  VisitedPlaceRepository,
  ItineraryRepository
} from './repositories/travel.repository';
import { TimelineAggregationService } from '../../shared/services/TimelineAggregationService';
import { TravelSearchProvider } from './services/TravelSearchProvider';
import { EntityRegistry } from '../../shared/services/EntityRegistry';

const router = Router();

const travelSearchProvider = new TravelSearchProvider();
EntityRegistry.getInstance().registerSearchProvider('Travel', travelSearchProvider);

const placeRepo = new PlaceRepository();
const tripRepo = new TripRepository();
const bucketPlaceRepo = new BucketPlaceRepository();
const visitedPlaceRepo = new VisitedPlaceRepository();
const itineraryRepo = new ItineraryRepository();

const timelineService = new TimelineAggregationService();
timelineService.registerProvider(new TravelTimelineProvider(tripRepo, visitedPlaceRepo, bucketPlaceRepo));

const placeService = new PlaceService(placeRepo);
const tripService = new TripService(tripRepo);
const bucketPlaceService = new BucketPlaceService(bucketPlaceRepo);
const visitedPlaceService = new VisitedPlaceService(visitedPlaceRepo);
const itineraryService = new ItineraryService(itineraryRepo);

const dashboardService = new TravelDashboardService(
  tripRepo,
  placeRepo,
  bucketPlaceRepo,
  visitedPlaceRepo,
  timelineService
);

const placeController = new PlaceController(placeService);
const tripController = new TripController(tripService);
const bucketPlaceController = new BucketPlaceController(bucketPlaceService);
const visitedPlaceController = new VisitedPlaceController(visitedPlaceService);
const itineraryController = new ItineraryController(itineraryService);
const dashboardController = new TravelDashboardController(dashboardService);

router.use(authenticate);

// --- Dashboard ---
router.get('/dashboard', dashboardController.getDashboardSummary);

// --- Place ---
router.post('/place', validateRequest(placeSchema), placeController.create);
router.get('/place', placeController.getAll);
router.get('/place/:id', placeController.getById);
router.put('/place/:id', validateRequest(placeSchema), placeController.update);
router.delete('/place/:id', placeController.delete);

// --- Trip ---
router.post('/trip', validateRequest(tripSchema), tripController.create);
router.get('/trip', tripController.getAll);
router.get('/trip/:id', tripController.getById);
router.put('/trip/:id', validateRequest(tripSchema), tripController.update);
router.delete('/trip/:id', tripController.delete);

// --- BucketPlace ---
router.post('/bucket', validateRequest(bucketPlaceSchema), bucketPlaceController.create);
router.get('/bucket', bucketPlaceController.getAll);
router.get('/bucket/:id', bucketPlaceController.getById);
router.put('/bucket/:id', validateRequest(bucketPlaceSchema), bucketPlaceController.update);
router.delete('/bucket/:id', bucketPlaceController.delete);

// --- VisitedPlace ---
router.post('/visited', validateRequest(visitedPlaceSchema), visitedPlaceController.create);
router.get('/visited', visitedPlaceController.getAll);
router.get('/visited/:id', visitedPlaceController.getById);
router.put('/visited/:id', validateRequest(visitedPlaceSchema), visitedPlaceController.update);
router.delete('/visited/:id', visitedPlaceController.delete);

// --- Itinerary ---
router.post('/itinerary', validateRequest(itinerarySchema), itineraryController.create);
router.get('/itinerary', itineraryController.getAll);
router.get('/itinerary/:id', itineraryController.getById);
router.put('/itinerary/:id', validateRequest(itinerarySchema), itineraryController.update);
router.delete('/itinerary/:id', itineraryController.delete);

export default router;
