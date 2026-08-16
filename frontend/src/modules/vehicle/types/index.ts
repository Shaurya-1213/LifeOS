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
