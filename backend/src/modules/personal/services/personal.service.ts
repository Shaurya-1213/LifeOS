import { BaseService } from '../../../shared/services/BaseService';
import { PersonRepository, DoctorRepository, HospitalRepository, MedicalRecordRepository, RelationshipRepository, EmergencyContactRepository, InsuranceRepository } from '../repositories/personal.repository';
import { IPerson } from '../models/Person';
import { IDoctor } from '../models/Doctor';
import { IHospital } from '../models/Hospital';
import { IMedicalRecord } from '../models/MedicalRecord';
import { IRelationship } from '../models/Relationship';
import { IEmergencyContact } from '../models/EmergencyContact';
import { IInsurance } from '../models/Insurance';
import mongoose from 'mongoose';

export class PersonService extends BaseService<IPerson> {
  constructor(protected readonly personRepository: PersonRepository) {
    super(personRepository);
  }
}

export class DoctorService extends BaseService<IDoctor> {
  constructor(protected readonly doctorRepository: DoctorRepository) {
    super(doctorRepository);
  }
}

export class HospitalService extends BaseService<IHospital> {
  constructor(protected readonly hospitalRepository: HospitalRepository) {
    super(hospitalRepository);
  }
}

export class MedicalRecordService extends BaseService<IMedicalRecord> {
  constructor(protected readonly medicalRecordRepository: MedicalRecordRepository) {
    super(medicalRecordRepository);
  }
}

export class RelationshipService extends BaseService<IRelationship> {
  constructor(protected readonly relationshipRepository: RelationshipRepository) {
    super(relationshipRepository);
  }
}

export class EmergencyContactService extends BaseService<IEmergencyContact> {
  constructor(protected readonly emergencyContactRepository: EmergencyContactRepository) {
    super(emergencyContactRepository);
  }
}

export class InsuranceService extends BaseService<IInsurance> {
  constructor(protected readonly insuranceRepository: InsuranceRepository) {
    super(insuranceRepository);
  }
}

export class HealthDashboardService {
  constructor(
    private personRepo: PersonRepository,
    private medicalRecordRepo: MedicalRecordRepository,
    private insuranceRepo: InsuranceRepository,
    private emergencyContactRepo: EmergencyContactRepository
  ) {}

  async getDashboardSummary(userId: string) {
    // Assuming userId is the createdBy for the personal records to filter by user.
    // If not, we would need to filter properly based on user context.
    const userFilter = { createdBy: userId, isDeleted: false };
    
    const [persons, medicalRecords, insurances] = await Promise.all([
      this.personRepo.findAll(userFilter),
      this.medicalRecordRepo.findAll(userFilter),
      this.insuranceRepo.findAll(userFilter)
    ]);

    const familyCount = persons.length;
    
    const bloodGroupSummary = persons.reduce((acc, person) => {
      if (person.bloodGroup) {
        acc[person.bloodGroup] = (acc[person.bloodGroup] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    // Medical Alerts & Medicine Today & BMI
    const medicalAlerts: string[] = [];
    const medicineToday: any[] = [];
    const upcomingAppointments: any[] = [];
    const vaccinationsDue: any[] = [];
    let latestWeight = 0;
    let latestHeight = 0;

    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    medicalRecords.forEach(record => {
      if (record.allergies) medicalAlerts.push(...record.allergies);
      if (record.chronicDiseases) medicalAlerts.push(...record.chronicDiseases);
      
      if (record.weight) latestWeight = record.weight;
      if (record.height) latestHeight = record.height;

      if (record.currentMedicines) {
        record.currentMedicines.forEach(med => {
          if (!med.endDate || new Date(med.endDate) >= now) {
            medicineToday.push(med);
          }
        });
      }

      if (record.vaccinations) {
        record.vaccinations.forEach(vac => {
          if (vac.nextDueDate && new Date(vac.nextDueDate) <= thirtyDaysFromNow) {
            vaccinationsDue.push(vac);
          }
        });
      }

      if (record.nextAppointment && new Date(record.nextAppointment) >= now) {
        upcomingAppointments.push({ personId: record.personId, date: record.nextAppointment });
      }
    });

    const bmi = latestWeight && latestHeight ? (latestWeight / Math.pow(latestHeight / 100, 2)).toFixed(2) : null;

    const insuranceExpiry = insurances.filter(ins => {
      return ins.expiryDate && new Date(ins.expiryDate) <= thirtyDaysFromNow && new Date(ins.expiryDate) >= now;
    });

    return {
      familyCount,
      bmi,
      bloodGroupSummary,
      medicalAlerts,
      medicineToday,
      vaccinationsDue,
      upcomingAppointments,
      insuranceExpiry
    };
  }
}
