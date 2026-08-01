import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';
import { FuelType } from '../../../shared/constants/VehicleEnums';

export interface IFuelLog extends IBaseModel {
  vehicle: mongoose.Types.ObjectId;
  date: Date;
  fuelType: FuelType;
  quantity: number;
  pricePerLiter: number;
  totalCost: number;
  odometer: number;
  station?: mongoose.Types.ObjectId; // ref Place
  fullTank: boolean;
  paymentMethod?: string;
  averageMileageAfterFill?: number; // Calculated mileage since last fill
  notes?: string;
}

const fuelLogSchema = new Schema<IFuelLog>({
  vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  date: { type: Date, required: true },
  fuelType: { type: String, enum: Object.values(FuelType), required: true },
  quantity: { type: Number, required: true },
  pricePerLiter: { type: Number, required: true },
  totalCost: { type: Number, required: true },
  odometer: { type: Number, required: true },
  station: { type: Schema.Types.ObjectId, ref: 'Place', required: false },
  fullTank: { type: Boolean, default: false },
  paymentMethod: { type: String, required: false },
  averageMileageAfterFill: { type: Number, required: false },
  notes: { type: String, required: false }
});

applyBaseSchema(fuelLogSchema);

export const FuelLog = mongoose.model<IFuelLog>('FuelLog', fuelLogSchema);
