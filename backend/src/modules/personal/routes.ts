import { Router } from 'express';
import { requireAuth } from '../../core/auth/auth';
import { validateRequest } from '../../middleware/validate';
import {
  personSchema,
  doctorSchema,
  hospitalSchema,
  medicalRecordSchema,
  relationshipSchema,
  emergencyContactSchema,
  insuranceSchema
} from './validation/schemas';
import {
  PersonController,
  DoctorController,
  HospitalController,
  MedicalRecordController,
  RelationshipController,
  EmergencyContactController,
  InsuranceController,
  HealthDashboardController
} from './controllers/personal.controller';
import {
  PersonService,
  DoctorService,
  HospitalService,
  MedicalRecordService,
  RelationshipService,
  EmergencyContactService,
  InsuranceService,
  HealthDashboardService
} from './services/personal.service';
import {
  PersonRepository,
  DoctorRepository,
  HospitalRepository,
  MedicalRecordRepository,
  RelationshipRepository,
  EmergencyContactRepository,
  InsuranceRepository
} from './repositories/personal.repository';

import { PersonalSearchProvider } from './services/PersonalSearchProvider';
import { EntityRegistry } from '../../shared/services/EntityRegistry';

const router = Router();

const personalSearchProvider = new PersonalSearchProvider();
EntityRegistry.getInstance().registerSearchProvider('Personal', personalSearchProvider);

// Instantiate Repositories
const personRepo = new PersonRepository();
const doctorRepo = new DoctorRepository();
const hospitalRepo = new HospitalRepository();
const medicalRecordRepo = new MedicalRecordRepository();
const relationshipRepo = new RelationshipRepository();
const emergencyContactRepo = new EmergencyContactRepository();
const insuranceRepo = new InsuranceRepository();

// Instantiate Services
const personService = new PersonService(personRepo);
const doctorService = new DoctorService(doctorRepo);
const hospitalService = new HospitalService(hospitalRepo);
const medicalRecordService = new MedicalRecordService(medicalRecordRepo);
const relationshipService = new RelationshipService(relationshipRepo);
const emergencyContactService = new EmergencyContactService(emergencyContactRepo);
const insuranceService = new InsuranceService(insuranceRepo);
const healthDashboardService = new HealthDashboardService(personRepo, medicalRecordRepo, insuranceRepo, emergencyContactRepo);

// Instantiate Controllers
const personController = new PersonController(personService);
const doctorController = new DoctorController(doctorService);
const hospitalController = new HospitalController(hospitalService);
const medicalRecordController = new MedicalRecordController(medicalRecordService);
const relationshipController = new RelationshipController(relationshipService);
const emergencyContactController = new EmergencyContactController(emergencyContactService);
const insuranceController = new InsuranceController(insuranceService);
const healthDashboardController = new HealthDashboardController(healthDashboardService);

// Middleware
router.use(requireAuth);

// --- Health Dashboard ---
router.get('/dashboard', healthDashboardController.getDashboardSummary);

// --- Person / Contact Routes ---
router.post('/person', validateRequest(personSchema), personController.create);
router.get('/person', personController.getAll);
router.get('/person/:id', personController.getById);
router.put('/person/:id', validateRequest(personSchema), personController.update);
router.delete('/person/:id', personController.delete);

router.post('/contacts', validateRequest(personSchema), personController.create);
router.get('/contacts', personController.getAll);
router.get('/contacts/:id', personController.getById);
router.put('/contacts/:id', validateRequest(personSchema), personController.update);
router.delete('/contacts/:id', personController.delete);

// --- Doctor Routes ---
router.post('/doctor', validateRequest(doctorSchema), doctorController.create);
router.get('/doctor', doctorController.getAll);
router.get('/doctor/:id', doctorController.getById);
router.put('/doctor/:id', validateRequest(doctorSchema), doctorController.update);
router.delete('/doctor/:id', doctorController.delete);

// --- Hospital Routes ---
router.post('/hospital', validateRequest(hospitalSchema), hospitalController.create);
router.get('/hospital', hospitalController.getAll);
router.get('/hospital/:id', hospitalController.getById);
router.put('/hospital/:id', validateRequest(hospitalSchema), hospitalController.update);
router.delete('/hospital/:id', hospitalController.delete);

// --- Medical Record Routes ---
router.post('/medical', validateRequest(medicalRecordSchema), medicalRecordController.create);
router.get('/medical', medicalRecordController.getAll);
router.get('/medical/:id', medicalRecordController.getById);
router.put('/medical/:id', validateRequest(medicalRecordSchema), medicalRecordController.update);
router.delete('/medical/:id', medicalRecordController.delete);

// --- Relationship Routes ---
router.post('/relationship', validateRequest(relationshipSchema), relationshipController.create);
router.get('/relationship', relationshipController.getAll);
router.get('/relationship/:id', relationshipController.getById);
router.put('/relationship/:id', validateRequest(relationshipSchema), relationshipController.update);
router.delete('/relationship/:id', relationshipController.delete);

// --- Emergency Contact Routes ---
router.post('/emergency-contact', validateRequest(emergencyContactSchema), emergencyContactController.create);
router.get('/emergency-contact', emergencyContactController.getAll);
router.get('/emergency-contact/:id', emergencyContactController.getById);
router.put('/emergency-contact/:id', validateRequest(emergencyContactSchema), emergencyContactController.update);
router.delete('/emergency-contact/:id', emergencyContactController.delete);

// --- Insurance Routes ---
router.post('/insurance', validateRequest(insuranceSchema), insuranceController.create);
router.get('/insurance', insuranceController.getAll);
router.get('/insurance/:id', insuranceController.getById);
router.put('/insurance/:id', validateRequest(insuranceSchema), insuranceController.update);
router.delete('/insurance/:id', insuranceController.delete);

export default router;
