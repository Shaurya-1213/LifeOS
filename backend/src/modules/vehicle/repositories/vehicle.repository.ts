import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { Vehicle, IVehicle } from '../models/Vehicle';
import { ServiceRecord, IServiceRecord } from '../models/ServiceRecord';
import { FuelLog, IFuelLog } from '../models/FuelLog';
import { RepairRecord, IRepairRecord } from '../models/RepairRecord';
import { PollutionCertificate, IPollutionCertificate } from '../models/PollutionCertificate';
import { Challan, IChallan } from '../models/Challan';

export class VehicleRepository extends BaseRepository<IVehicle> {
  constructor() {
    super(Vehicle);
  }
}

export class ServiceRecordRepository extends BaseRepository<IServiceRecord> {
  constructor() {
    super(ServiceRecord);
  }
}

export class FuelLogRepository extends BaseRepository<IFuelLog> {
  constructor() {
    super(FuelLog);
  }
}

export class RepairRecordRepository extends BaseRepository<IRepairRecord> {
  constructor() {
    super(RepairRecord);
  }
}

export class PollutionCertificateRepository extends BaseRepository<IPollutionCertificate> {
  constructor() {
    super(PollutionCertificate);
  }
}

export class ChallanRepository extends BaseRepository<IChallan> {
  constructor() {
    super(Challan);
  }
}
