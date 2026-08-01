import { BaseService } from '../../../shared/services/BaseService';
import {
  VehicleRepository,
  ServiceRecordRepository,
  FuelLogRepository,
  RepairRecordRepository,
  PollutionCertificateRepository,
  ChallanRepository
} from '../repositories/vehicle.repository';
import { IVehicle } from '../models/Vehicle';
import { IServiceRecord } from '../models/ServiceRecord';
import { IFuelLog } from '../models/FuelLog';
import { IRepairRecord } from '../models/RepairRecord';
import { IPollutionCertificate } from '../models/PollutionCertificate';
import { IChallan } from '../models/Challan';
import { ITimelineProvider, ITimelineEvent, TimelineAggregationService } from '../../../shared/services/TimelineAggregationService';
import { Insurance } from '../../personal/models/Insurance'; // assuming it's exported and can be used directly for analytics

export class VehicleService extends BaseService<IVehicle> {
  constructor(protected readonly repo: VehicleRepository) {
    super(repo);
  }
}

export class ServiceRecordService extends BaseService<IServiceRecord> {
  constructor(protected readonly repo: ServiceRecordRepository) {
    super(repo);
  }
}

export class FuelLogService extends BaseService<IFuelLog> {
  constructor(protected readonly repo: FuelLogRepository) {
    super(repo);
  }
}

export class RepairRecordService extends BaseService<IRepairRecord> {
  constructor(protected readonly repo: RepairRecordRepository) {
    super(repo);
  }
}

export class PollutionCertificateService extends BaseService<IPollutionCertificate> {
  constructor(protected readonly repo: PollutionCertificateRepository) {
    super(repo);
  }
}

export class ChallanService extends BaseService<IChallan> {
  constructor(protected readonly repo: ChallanRepository) {
    super(repo);
  }
}

// --- Timeline Provider ---

export class VehicleTimelineProvider implements ITimelineProvider {
  constructor(
    private vehicleRepo: VehicleRepository,
    private fuelLogRepo: FuelLogRepository,
    private serviceRepo: ServiceRecordRepository,
    private repairRepo: RepairRecordRepository,
    private pUCCertRepo: PollutionCertificateRepository,
    private challanRepo: ChallanRepository
  ) {}

  async getEvents(userId: string, startDate?: Date, endDate?: Date): Promise<ITimelineEvent[]> {
    const filter = { createdBy: userId, isDeleted: false };
    const events: ITimelineEvent[] = [];

    // Vehicles
    const vehicles = await this.vehicleRepo.findAll(filter);
    vehicles.forEach(v => {
      if (v.purchaseDate) {
        events.push({
          id: `veh_add_${v._id}`,
          type: 'Vehicle',
          title: `Purchased Vehicle: ${v.brand} ${v.model}`,
          date: v.purchaseDate,
          imageUrl: v.coverImage,
          meta: { action: 'Vehicle Purchased' }
        });
      }
    });

    // Fuel Logs
    const fuelLogs = await this.fuelLogRepo.findAll(filter);
    fuelLogs.forEach(f => {
      events.push({
        id: `fuel_${f._id}`,
        type: 'Vehicle',
        title: `Fuel Added: ${f.quantity}L`,
        date: f.date,
        meta: { action: 'Fuel Filled', cost: f.totalCost }
      });
    });

    // Service Records
    const services = await this.serviceRepo.findAll(filter);
    services.forEach(s => {
      events.push({
        id: `srv_${s._id}`,
        type: 'Vehicle',
        title: `Service Completed: ${s.serviceType}`,
        date: s.serviceDate,
        meta: { action: 'Service Completed', cost: s.totalCost }
      });
    });

    // Repair Records
    const repairs = await this.repairRepo.findAll(filter);
    repairs.forEach(r => {
      events.push({
        id: `rep_${r._id}`,
        type: 'Vehicle',
        title: `Repair Completed`,
        date: r.repairDate,
        description: r.description,
        meta: { action: 'Repair Completed', cost: r.cost }
      });
    });

    // Pollution Certs
    const pucs = await this.pUCCertRepo.findAll(filter);
    pucs.forEach(p => {
      events.push({
        id: `puc_${p._id}`,
        type: 'Vehicle',
        title: `Pollution Certificate Renewed`,
        date: p.issueDate,
        meta: { action: 'Pollution Renewed' }
      });
    });

    // Challans
    const challans = await this.challanRepo.findAll(filter);
    challans.forEach(c => {
      events.push({
        id: `cha_${c._id}`,
        type: 'Vehicle',
        title: `Challan Received`,
        date: c.date,
        description: c.reason,
        meta: { action: 'Challan Added', amount: c.amount }
      });
    });

    return events.filter(e => {
      if (startDate && e.date < startDate) return false;
      if (endDate && e.date > endDate) return false;
      return true;
    });
  }
}

// --- Analytics Service ---
export class VehicleAnalyticsService {
  constructor(
    private fuelLogRepo: FuelLogRepository,
    private serviceRepo: ServiceRecordRepository,
    private repairRepo: RepairRecordRepository,
    private challanRepo: ChallanRepository
  ) {}

  async getAnalytics(userId: string) {
    const filter = { createdBy: userId, isDeleted: false };
    const [fuels, services, repairs, challans] = await Promise.all([
      this.fuelLogRepo.findAll(filter),
      this.serviceRepo.findAll(filter),
      this.repairRepo.findAll(filter),
      this.challanRepo.findAll(filter)
    ]);

    // Insurances: we'd need insuranceRepo but let's query the Model directly for now
    const insurances = await Insurance.find({ ownerType: 'Vehicle', createdBy: userId, isDeleted: false });

    let fuelCost = 0;
    let serviceCost = 0;
    let repairCost = 0;
    let challanCost = 0;
    let insuranceCost = 0;

    fuels.forEach(f => fuelCost += f.totalCost);
    services.forEach(s => serviceCost += s.totalCost);
    repairs.forEach(r => repairCost += r.cost);
    challans.forEach(c => challanCost += c.amount);
    insurances.forEach(i => insuranceCost += (i.premium || 0));

    const totalOwnershipCost = fuelCost + serviceCost + repairCost + challanCost + insuranceCost;

    // Averages (mocked for simplicity - actual logic would divide by km or days)
    const costPerDay = totalOwnershipCost / 365; // placeholder
    const costPerKM = totalOwnershipCost / 10000; // placeholder

    const bestMileage = fuels.reduce((max, f) => Math.max(max, f.averageMileageAfterFill || 0), 0);
    let worstMileage = fuels.reduce((min, f) => {
      const mil = f.averageMileageAfterFill || Infinity;
      return mil < min ? mil : min;
    }, Infinity);
    if (worstMileage === Infinity) worstMileage = 0;
    
    // Average mileage
    let sumMil = 0;
    let cntMil = 0;
    fuels.forEach(f => {
      if (f.averageMileageAfterFill) { sumMil += f.averageMileageAfterFill; cntMil++; }
    });
    const averageMileage = cntMil > 0 ? sumMil / cntMil : 0;

    const monthlyExpense = totalOwnershipCost / 12; // simplified
    const yearlyExpense = totalOwnershipCost; // simplified

    return {
      fuelCost,
      serviceCost,
      repairCost,
      challanCost,
      insuranceCost,
      totalOwnershipCost,
      costPerDay,
      costPerKM,
      monthlyExpense,
      yearlyExpense,
      lifetimeExpense: totalOwnershipCost,
      averageMileage,
      bestMileage,
      worstMileage,
      fuelConsumptionTrend: fuels.sort((a,b) => a.date.getTime() - b.date.getTime()).map(f => ({ date: f.date, mileage: f.averageMileageAfterFill || 0 }))
    };
  }
}

// --- Dashboard Service ---
export class VehicleDashboardService {
  constructor(
    private vehicleRepo: VehicleRepository,
    private serviceRepo: ServiceRecordRepository,
    private repairRepo: RepairRecordRepository,
    private fuelLogRepo: FuelLogRepository,
    private timelineService: TimelineAggregationService,
    private analyticsService: VehicleAnalyticsService
  ) {}

  async getDashboardSummary(userId: string) {
    const filter = { createdBy: userId, isDeleted: false };
    const [
      vehicles,
      services,
      repairs,
      fuels,
      timelinePreview,
      analytics
    ] = await Promise.all([
      this.vehicleRepo.findAll(filter),
      this.serviceRepo.findAll(filter),
      this.repairRepo.findAll(filter),
      this.fuelLogRepo.findAll(filter),
      this.timelineService.getTimeline(userId).then(t => t.slice(0, 10)),
      this.analyticsService.getAnalytics(userId)
    ]);

    const upcomingServices = services
      .filter(s => s.nextServiceDate) // in real logic, check if date > now
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 5);

    const recentRepairs = [...repairs].sort((a, b) => b.repairDate.getTime() - a.repairDate.getTime()).slice(0, 5);
    const recentFuelLogs = [...fuels].sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 5);

    return {
      vehicles,
      upcomingServices,
      insuranceExpiry: [], // Simplified
      pollutionExpiry: [], // Simplified
      recentRepairs,
      recentFuelLogs,
      lifetimeExpense: analytics.lifetimeExpense,
      currentOdometer: vehicles.reduce((max, v) => Math.max(max, v.currentOdometer || 0), 0),
      averageMileage: analytics.averageMileage,
      timelinePreview
    };
  }
}
