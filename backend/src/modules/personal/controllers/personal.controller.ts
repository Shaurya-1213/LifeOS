import { Request, Response } from 'express';
import { BaseController } from '../../../shared/controllers/BaseController';
import { sendResponse } from '../../../utils/response';
import { AuthRequest } from '../../../core/auth/auth';
import { 
  PersonService, 
  DoctorService, 
  HospitalService, 
  MedicalRecordService, 
  RelationshipService, 
  EmergencyContactService, 
  InsuranceService,
  HealthDashboardService
} from '../services/personal.service';
import { IPerson } from '../models/Person';
import { IDoctor } from '../models/Doctor';
import { IHospital } from '../models/Hospital';
import { IMedicalRecord } from '../models/MedicalRecord';
import { IRelationship } from '../models/Relationship';
import { IEmergencyContact } from '../models/EmergencyContact';
import { IInsurance } from '../models/Insurance';

export class PersonController extends BaseController<IPerson> {
  constructor(protected readonly personService: PersonService) {
    super(personService);
  }
}

export class DoctorController extends BaseController<IDoctor> {
  constructor(protected readonly doctorService: DoctorService) {
    super(doctorService);
  }
}

export class HospitalController extends BaseController<IHospital> {
  constructor(protected readonly hospitalService: HospitalService) {
    super(hospitalService);
  }
}

export class MedicalRecordController extends BaseController<IMedicalRecord> {
  constructor(protected readonly medicalRecordService: MedicalRecordService) {
    super(medicalRecordService);
  }
}

export class RelationshipController extends BaseController<IRelationship> {
  constructor(protected readonly relationshipService: RelationshipService) {
    super(relationshipService);
  }
}

export class EmergencyContactController extends BaseController<IEmergencyContact> {
  constructor(protected readonly emergencyContactService: EmergencyContactService) {
    super(emergencyContactService);
  }
}

export class InsuranceController extends BaseController<IInsurance> {
  constructor(protected readonly insuranceService: InsuranceService) {
    super(insuranceService);
  }
}

export class HealthDashboardController {
  constructor(private dashboardService: HealthDashboardService) {}

  getDashboardSummary = async (req: AuthRequest, res: Response) => {
    try {
      const summary = await this.dashboardService.getDashboardSummary(req.user?.id as string);
      return sendResponse({ res, message: 'Fetched successfully', data: summary });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
