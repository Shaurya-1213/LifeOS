export interface IPerson {
  _id: string;
  firstName: string;
  lastName: string;
  nickname?: string;
  relationship?: string;
  gender?: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  dateOfBirth?: string;
  bloodGroup?: 'A+' | 'A-' | 'B+' | 'B-' | 'O+' | 'O-' | 'AB+' | 'AB-';
  phoneNumbers?: { label: string; number: string }[];
  email?: string;
  addresses?: { label: string; address: string }[];
  profilePhoto?: string;
  favorite: boolean;
  notes?: string;
}

export interface IDoctor {
  _id: string;
  name: string;
  specialization: string;
  phone?: string;
  email?: string;
  clinicAddress?: string;
  hospitalId?: string;
  notes?: string;
}

export interface IHospital {
  _id: string;
  name: string;
  address: string;
  emergencyPhone?: string;
  generalPhone?: string;
  website?: string;
  notes?: string;
}

export interface IMedicine {
  _id?: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate?: string;
  endDate?: string;
  prescribedBy?: string;
  reminder?: boolean;
}

export interface IMedicalRecord {
  _id: string;
  personId: string;
  height?: number;
  weight?: number;
  allergies?: string[];
  chronicDiseases?: string[];
  currentMedicines?: IMedicine[];
  vaccinations?: { name: string; date: string; nextDueDate?: string }[];
  surgeries?: { name: string; date: string; hospitalId?: string; notes?: string }[];
  doctorId?: string;
  hospitalId?: string;
  insuranceId?: string;
  attachments?: string[];
  nextAppointment?: string;
  reminders?: boolean;
  notes?: string;
}

export interface IPeriodCycle {
  _id?: string;
  startDate: string;
  endDate?: string;
  cycleLength?: number;
  periodLength?: number;
  symptoms?: string[];
  notes?: string;
}

export interface IRelationship {
  _id: string;
  personId: string;
  partnerName?: string;
  partnerId?: string;
  anniversaryDate?: string;
  
  periodTrackingEnabled: boolean;
  averageCycleLength?: number;
  averagePeriodLength?: number;
  previousCycles?: IPeriodCycle[];
  estimatedNextPeriod?: string;
  estimatedOvulation?: string;
  fertileWindow?: { start: string; end: string };

  giftIdeas?: string[];
  importantDates?: { title: string; date: string; reminder: boolean }[];
  sharedMemories?: string[];
  notes?: string;
}

export interface IEmergencyContact {
  _id: string;
  personId: string;
  contactName: string;
  phone: string;
  relationship: string;
  type: 'Primary' | 'Secondary' | 'Doctor' | 'Hospital' | 'Police' | 'Ambulance';
  priority: number;
}

export interface IInsurance {
  _id: string;
  personId: string;
  provider: string;
  policyNumber: string;
  type: string;
  expiryDate: string;
  coverage: number;
  nominee?: string;
  nomineeId?: string;
  premium?: number;
  renewalReminder?: boolean;
  documents?: string[];
  notes?: string;
}

export interface IHealthDashboard {
  familyCount: number;
  bmi: string | null;
  bloodGroupSummary: Record<string, number>;
  medicalAlerts: string[];
  medicineToday: IMedicine[];
  vaccinationsDue: any[];
  upcomingAppointments: any[];
  insuranceExpiry: IInsurance[];
}
