import { Router } from 'express';
import { requireAuth } from '../../core/auth/auth';
import { validateRequest } from '../../middleware/validate';
import {
  vehicleSchema,
  serviceRecordSchema,
  fuelLogSchema,
  repairRecordSchema,
  pollutionCertificateSchema,
  challanSchema
} from './validation/schemas';
import {
  VehicleController,
  ServiceRecordController,
  FuelLogController,
  RepairRecordController,
  PollutionCertificateController,
  ChallanController,
  VehicleDashboardController,
  VehicleAnalyticsController
} from './controllers/vehicle.controller';
import {
  VehicleService,
  ServiceRecordService,
  FuelLogService,
  RepairRecordService,
  PollutionCertificateService,
  ChallanService,
  VehicleDashboardService,
  VehicleAnalyticsService,
  VehicleTimelineProvider
} from './services/vehicle.service';
import {
  VehicleRepository,
  ServiceRecordRepository,
  FuelLogRepository,
  RepairRecordRepository,
  PollutionCertificateRepository,
  ChallanRepository
} from './repositories/vehicle.repository';
import { TimelineAggregationService } from '../../shared/services/TimelineAggregationService';

import { VehicleSearchProvider } from './services/VehicleSearchProvider';
import { EntityRegistry } from '../../shared/services/EntityRegistry';

const router = Router();

const vehicleSearchProvider = new VehicleSearchProvider();
EntityRegistry.getInstance().registerSearchProvider('Vehicle', vehicleSearchProvider);

const vehicleRepo = new VehicleRepository();
const serviceRepo = new ServiceRecordRepository();
const fuelRepo = new FuelLogRepository();
const repairRepo = new RepairRecordRepository();
const pucRepo = new PollutionCertificateRepository();
const challanRepo = new ChallanRepository();

const timelineService = new TimelineAggregationService();
timelineService.registerProvider(new VehicleTimelineProvider(
  vehicleRepo,
  fuelRepo,
  serviceRepo,
  repairRepo,
  pucRepo,
  challanRepo
));

const vehicleService = new VehicleService(vehicleRepo);
const serviceRecordService = new ServiceRecordService(serviceRepo);
const fuelLogService = new FuelLogService(fuelRepo);
const repairRecordService = new RepairRecordService(repairRepo);
const pollutionCertificateService = new PollutionCertificateService(pucRepo);
const challanService = new ChallanService(challanRepo);

const analyticsService = new VehicleAnalyticsService(fuelRepo, serviceRepo, repairRepo, challanRepo);
const dashboardService = new VehicleDashboardService(
  vehicleRepo,
  serviceRepo,
  repairRepo,
  fuelRepo,
  timelineService,
  analyticsService
);

const vehicleController = new VehicleController(vehicleService);
const serviceRecordController = new ServiceRecordController(serviceRecordService);
const fuelLogController = new FuelLogController(fuelLogService);
const repairRecordController = new RepairRecordController(repairRecordService);
const pollutionCertificateController = new PollutionCertificateController(pollutionCertificateService);
const challanController = new ChallanController(challanService);
const dashboardController = new VehicleDashboardController(dashboardService);
const analyticsController = new VehicleAnalyticsController(analyticsService);

router.use(requireAuth);

// Dashboard & Analytics
router.get('/dashboard', dashboardController.getDashboardSummary);
router.get('/analytics', analyticsController.getAnalytics);

// Vehicle
router.post('/', validateRequest(vehicleSchema), vehicleController.create);
router.get('/', vehicleController.getAll);
router.get('/:id', vehicleController.getById);
router.put('/:id', validateRequest(vehicleSchema), vehicleController.update);
router.delete('/:id', vehicleController.delete);

router.post('/vehicle', validateRequest(vehicleSchema), vehicleController.create);
router.get('/vehicle', vehicleController.getAll);
router.get('/vehicle/:id', vehicleController.getById);
router.put('/vehicle/:id', validateRequest(vehicleSchema), vehicleController.update);
router.delete('/vehicle/:id', vehicleController.delete);

// Service Record
router.post('/service', validateRequest(serviceRecordSchema), serviceRecordController.create);
router.get('/service', serviceRecordController.getAll);
router.get('/service/:id', serviceRecordController.getById);
router.put('/service/:id', validateRequest(serviceRecordSchema), serviceRecordController.update);
router.delete('/service/:id', serviceRecordController.delete);

// Fuel Log
router.post('/fuel', validateRequest(fuelLogSchema), fuelLogController.create);
router.get('/fuel', fuelLogController.getAll);
router.get('/fuel/:id', fuelLogController.getById);
router.put('/fuel/:id', validateRequest(fuelLogSchema), fuelLogController.update);
router.delete('/fuel/:id', fuelLogController.delete);

// Repair Record
router.post('/repair', validateRequest(repairRecordSchema), repairRecordController.create);
router.get('/repair', repairRecordController.getAll);
router.get('/repair/:id', repairRecordController.getById);
router.put('/repair/:id', validateRequest(repairRecordSchema), repairRecordController.update);
router.delete('/repair/:id', repairRecordController.delete);

// Pollution Certificate
router.post('/pollution', validateRequest(pollutionCertificateSchema), pollutionCertificateController.create);
router.get('/pollution', pollutionCertificateController.getAll);
router.get('/pollution/:id', pollutionCertificateController.getById);
router.put('/pollution/:id', validateRequest(pollutionCertificateSchema), pollutionCertificateController.update);
router.delete('/pollution/:id', pollutionCertificateController.delete);

// Challan
router.post('/challan', validateRequest(challanSchema), challanController.create);
router.get('/challan', challanController.getAll);
router.get('/challan/:id', challanController.getById);
router.put('/challan/:id', validateRequest(challanSchema), challanController.update);
router.delete('/challan/:id', challanController.delete);

export default router;
