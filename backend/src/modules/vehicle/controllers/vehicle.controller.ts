import { Request, Response } from 'express';
import { BaseController } from '../../../shared/controllers/BaseController';
import { sendResponse } from '../../../utils/response';
import { AuthRequest } from '../../../core/auth/auth';
import {
  VehicleService,
  ServiceRecordService,
  FuelLogService,
  RepairRecordService,
  PollutionCertificateService,
  ChallanService,
  VehicleDashboardService,
  VehicleAnalyticsService
} from '../services/vehicle.service';
import { IVehicle } from '../models/Vehicle';
import { IServiceRecord } from '../models/ServiceRecord';
import { IFuelLog } from '../models/FuelLog';
import { IRepairRecord } from '../models/RepairRecord';
import { IPollutionCertificate } from '../models/PollutionCertificate';
import { IChallan } from '../models/Challan';

export class VehicleController extends BaseController<IVehicle> {
  constructor(protected readonly vehicleService: VehicleService) {
    super(vehicleService);
  }
}

export class ServiceRecordController extends BaseController<IServiceRecord> {
  constructor(protected readonly serviceRecordService: ServiceRecordService) {
    super(serviceRecordService);
  }
}

export class FuelLogController extends BaseController<IFuelLog> {
  constructor(protected readonly fuelLogService: FuelLogService) {
    super(fuelLogService);
  }
}

export class RepairRecordController extends BaseController<IRepairRecord> {
  constructor(protected readonly repairRecordService: RepairRecordService) {
    super(repairRecordService);
  }
}

export class PollutionCertificateController extends BaseController<IPollutionCertificate> {
  constructor(protected readonly pollutionCertificateService: PollutionCertificateService) {
    super(pollutionCertificateService);
  }
}

export class ChallanController extends BaseController<IChallan> {
  constructor(protected readonly challanService: ChallanService) {
    super(challanService);
  }
}

export class VehicleDashboardController {
  constructor(private dashboardService: VehicleDashboardService) {}

  getDashboardSummary = async (req: AuthRequest, res: Response) => {
    try {
      const summary = await this.dashboardService.getDashboardSummary(req.user?.id as string);
      return sendResponse({ res, message: 'Fetched successfully', data: summary });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}

export class VehicleAnalyticsController {
  constructor(private analyticsService: VehicleAnalyticsService) {}

  getAnalytics = async (req: AuthRequest, res: Response) => {
    try {
      const analytics = await this.analyticsService.getAnalytics(req.user?.id as string);
      return sendResponse({ res, message: 'Fetched successfully', data: analytics });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
