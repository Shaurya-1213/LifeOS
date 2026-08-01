import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { Person, IPerson } from '../models/Person';
import { Doctor, IDoctor } from '../models/Doctor';
import { Hospital, IHospital } from '../models/Hospital';
import { MedicalRecord, IMedicalRecord } from '../models/MedicalRecord';
import { Relationship, IRelationship } from '../models/Relationship';
import { EmergencyContact, IEmergencyContact } from '../models/EmergencyContact';
import { Insurance, IInsurance } from '../models/Insurance';

export class PersonRepository extends BaseRepository<IPerson> {
  constructor() {
    super(Person);
  }
}

export class DoctorRepository extends BaseRepository<IDoctor> {
  constructor() {
    super(Doctor);
  }
}

export class HospitalRepository extends BaseRepository<IHospital> {
  constructor() {
    super(Hospital);
  }
}

export class MedicalRecordRepository extends BaseRepository<IMedicalRecord> {
  constructor() {
    super(MedicalRecord);
  }
}

export class RelationshipRepository extends BaseRepository<IRelationship> {
  constructor() {
    super(Relationship);
  }
}

export class EmergencyContactRepository extends BaseRepository<IEmergencyContact> {
  constructor() {
    super(EmergencyContact);
  }
}

export class InsuranceRepository extends BaseRepository<IInsurance> {
  constructor() {
    super(Insurance);
  }
}
