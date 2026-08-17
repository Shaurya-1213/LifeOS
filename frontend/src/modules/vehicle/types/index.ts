export enum VehicleType {
  Car = 'Car', Bike = 'Bike', Scooter = 'Scooter', Truck = 'Truck', SUV = 'SUV', Van = 'Van', Electric = 'Electric', Hybrid = 'Hybrid', Other = 'Other'
}
export enum FuelType {
  Petrol = 'Petrol', Diesel = 'Diesel', CNG = 'CNG', Electric = 'Electric', Hybrid = 'Hybrid', Other = 'Other'
}
export enum ServiceCategory {
  Routine = 'Routine', Repair = 'Repair', Bodywork = 'Bodywork', Inspection = 'Inspection', Tire = 'Tire', Washing = 'Washing', Other = 'Other'
}

export interface IVehicle {
  _id: string;
  name: string;
  brand: string;
  model: string;
  variant?: string;
  registrationNumber: string;
  vehicleType: VehicleType;
  fuelType: FuelType;
  manufacturerYear?: number;
  ownershipType?: string;
  purchaseSource?: string;
  VIN?: string;
  registrationExpiry?: string;
  purchaseDate?: string;
  purchasePrice?: number;
  currentOdometer?: number;
  averageMileage?: number;
  color?: string;
  coverImage?: string;
  photos?: string[];
  favorite: boolean;
  notes?: string;
}

export interface IServiceRecord {
  _id: string;
  vehicle: string;
  serviceDate: string;
  serviceCenter?: string;
  odometer: number;
  serviceType: ServiceCategory;
  description?: string;
  laborCost?: number;
  partsCost?: number;
  totalCost: number;
  notes?: string;
}

export interface IFuelLog {
  _id: string;
  vehicle: string;
  date: string;
  fuelType: FuelType;
  quantity: number;
  pricePerLiter: number;
  totalCost: number;
  odometer: number;
  fullTank: boolean;
  notes?: string;
}

export interface IRepairRecord {
  _id: string;
  vehicle: string;
  repairDate: string;
  issueDescription: string;
  resolutionDescription?: string;
  repairCost: number;
  odometer?: number;
  notes?: string;
}

export interface IPollutionCertificate {
  _id: string;
  vehicle: string;
  certificateNumber: string;
  issueDate: string;
  expiryDate: string;
  cost?: number;
  testingCenter?: string;
  validityStatus?: string;
}

export interface IChallan {
  _id: string;
  vehicle: string;
  challanNumber: string;
  violationDate: string;
  violationType: string;
  fineAmount: number;
  paymentStatus: 'Pending' | 'Paid' | 'Disputed';
  location?: string;
  paidDate?: string;
}

export interface IVehicleDashboard {
  vehicles: IVehicle[];
  upcomingServices: any[];
  insuranceExpiry: any[];
  pollutionExpiry: any[];
  recentRepairs: any[];
  recentFuelLogs: any[];
  lifetimeExpense: number;
  currentOdometer: number;
  averageMileage: number;
  timelinePreview: any[];
}

export interface IVehicleAnalytics {
  fuelCost: number;
  serviceCost: number;
  repairCost: number;
  challanCost: number;
  insuranceCost: number;
  totalOwnershipCost: number;
  costPerDay: number;
  costPerKM: number;
  monthlyExpense: number;
  yearlyExpense: number;
  lifetimeExpense: number;
  averageMileage: number;
  bestMileage: number;
  worstMileage: number;
  fuelConsumptionTrend: { date: string; mileage: number }[];
}
