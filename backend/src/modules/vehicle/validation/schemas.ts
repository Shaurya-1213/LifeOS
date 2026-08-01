import { z } from 'zod';
import { VehicleType, FuelType, ServiceCategory } from '../../../shared/constants/VehicleEnums';

export const vehicleSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    brand: z.string().min(1),
    model: z.string().min(1),
    variant: z.string().optional(),
    registrationNumber: z.string().min(1),
    engineNumber: z.string().optional(),
    chassisNumber: z.string().optional(),
    vehicleType: z.nativeEnum(VehicleType),
    fuelType: z.nativeEnum(FuelType),
    manufacturerYear: z.number().optional(),
    ownershipType: z.string().optional(),
    purchaseSource: z.string().optional(),
    VIN: z.string().optional(),
    registrationExpiry: z.string().optional(),
    purchaseDate: z.string().or(z.date()).optional(),
    purchasePrice: z.number().optional(),
    currentOdometer: z.number().optional(),
    averageMileage: z.number().optional(),
    color: z.string().optional(),
    coverImage: z.string().optional(),
    photos: z.array(z.string()).optional(),
    insurance: z.array(z.string()).optional(),
    documents: z.array(z.string()).optional(),
    favorite: z.boolean().optional(),
    notes: z.string().optional(),
    aiMetadata: z.object({
      healthScore: z.number().nullable(),
      maintenanceAdvice: z.array(z.string()).nullable(),
      costInsights: z.array(z.string()).nullable(),
      predictedNextService: z.string().or(z.date()).nullable()
    }).optional()
  })
});

const partReplacementSchema = z.object({
  part: z.string(),
  brand: z.string().optional(),
  cost: z.number(),
  warranty: z.string().optional()
});

export const serviceRecordSchema = z.object({
  body: z.object({
    vehicle: z.string(),
    serviceDate: z.string().or(z.date()),
    serviceCenter: z.string().optional(),
    odometer: z.number(),
    serviceType: z.nativeEnum(ServiceCategory),
    description: z.string().optional(),
    partsChanged: z.array(partReplacementSchema).optional(),
    laborCost: z.number().optional(),
    partsCost: z.number().optional(),
    totalCost: z.number(),
    invoiceAttachments: z.array(z.string()).optional(),
    nextServiceDate: z.string().optional(),
    nextServiceOdometer: z.number().optional(),
    notes: z.string().optional()
  })
});

export const fuelLogSchema = z.object({
  body: z.object({
    vehicle: z.string(),
    date: z.string().or(z.date()),
    fuelType: z.nativeEnum(FuelType),
    quantity: z.number(),
    pricePerLiter: z.number(),
    totalCost: z.number(),
    odometer: z.number(),
    station: z.string().optional(),
    fullTank: z.boolean().optional(),
    paymentMethod: z.string().optional(),
    averageMileageAfterFill: z.number().optional(),
    notes: z.string().optional()
  })
});

export const repairRecordSchema = z.object({
  body: z.object({
    vehicle: z.string(),
    repairDate: z.string().or(z.date()),
    repairCenter: z.string().optional(),
    description: z.string(),
    partsChanged: z.array(partReplacementSchema).optional(),
    cost: z.number(),
    attachments: z.array(z.string()).optional(),
    underWarranty: z.boolean().optional(),
    notes: z.string().optional()
  })
});

export const pollutionCertificateSchema = z.object({
  body: z.object({
    vehicle: z.string(),
    certificateNumber: z.string(),
    issueDate: z.string().or(z.date()),
    expiryDate: z.string(),
    issuingCenter: z.string().optional(),
    attachments: z.array(z.string()).optional()
  })
});

export const challanSchema = z.object({
  body: z.object({
    vehicle: z.string(),
    challanNumber: z.string(),
    date: z.string().or(z.date()),
    location: z.string().optional(),
    reason: z.string(),
    amount: z.number(),
    status: z.enum(['Pending', 'Paid', 'Disputed']).optional(),
    attachments: z.array(z.string()).optional()
  })
});
