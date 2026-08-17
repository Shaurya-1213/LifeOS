import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { VehicleType, FuelType } from '../../../shared/constants/VehicleEnums';

export interface IVehicle extends IBaseModel {
  name: string;
  brand: string;
  vehicleModel: string;
  variant?: string;
  registrationNumber: string;
  engineNumber?: string;
  chassisNumber?: string;
  vehicleType: VehicleType;
  fuelType: FuelType;
  manufacturerYear?: number;
  ownershipType?: string; // e.g., 'Owned', 'Leased', 'Financed'
  purchaseSource?: string; // e.g., 'Dealership', 'Private'
  VIN?: string;
  registrationExpiry?: mongoose.Types.ObjectId; // refs Reminder
  purchaseDate?: Date;
  purchasePrice?: number;
  currentOdometer?: number;
  averageMileage?: number;
  color?: string;
  coverImage?: string;
  photos?: string[];
  insurance?: mongoose.Types.ObjectId[]; // refs Insurance
  documents?: mongoose.Types.ObjectId[]; // refs VehicleDocument
  favorite: boolean;
  notes?: string;
  aiMetadata?: {
    healthScore: number | null;
    maintenanceAdvice: string[] | null;
    costInsights: string[] | null;
    predictedNextService: Date | null;
  };
  searchText?: string;
}

const vehicleSchema = new Schema<IVehicle>({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  vehicleModel: { type: String, required: false },
  variant: { type: String, required: false },
  registrationNumber: { type: String, required: true },
  engineNumber: { type: String, required: false },
  chassisNumber: { type: String, required: false },
  vehicleType: { type: String, enum: Object.values(VehicleType), required: true },
  fuelType: { type: String, enum: Object.values(FuelType), required: true },
  manufacturerYear: { type: Number, required: false },
  ownershipType: { type: String, required: false },
  purchaseSource: { type: String, required: false },
  VIN: { type: String, required: false },
  registrationExpiry: { type: Schema.Types.ObjectId, ref: 'Reminder', required: false },
  purchaseDate: { type: Date, required: false },
  purchasePrice: { type: Number, required: false },
  currentOdometer: { type: Number, required: false },
  averageMileage: { type: Number, required: false },
  color: { type: String, required: false },
  coverImage: { type: String, required: false },
  photos: [{ type: String }],
  insurance: [{ type: Schema.Types.ObjectId, ref: 'Insurance' }],
  documents: [{ type: Schema.Types.ObjectId, ref: 'Document' }],
  favorite: { type: Boolean, default: false },
  notes: { type: String, required: false },
  aiMetadata: {
    healthScore: { type: Number, default: null },
    maintenanceAdvice: [{ type: String }],
    costInsights: [{ type: String }],
    predictedNextService: { type: Date, default: null }
  },
  searchText: { type: String, required: false }
});

applyBaseSchema(vehicleSchema);

vehicleSchema.pre('save', function(next?: any) {
  const vehicle = this as any;
  const parts = [
    vehicle.name,
    vehicle.brand,
    vehicle.vehicleModel,
    vehicle.variant,
    vehicle.registrationNumber,
    vehicle.VIN,
    vehicle.notes
  ].filter(Boolean);
  
  vehicle.searchText = parts.join(' ').toLowerCase();
  if (typeof next === 'function') next();
});

export const Vehicle = mongoose.model<IVehicle>('Vehicle', vehicleSchema);
