import mongoose, { Schema } from 'mongoose';
import { IBaseModel, applyBaseSchema } from '../../../shared/models/BaseModel';

export interface IPerson extends IBaseModel {
  firstName: string;
  lastName: string;
  nickname?: string;
  relationship?: string;
  gender?: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  dateOfBirth?: Date;
  bloodGroup?: 'A+' | 'A-' | 'B+' | 'B-' | 'O+' | 'O-' | 'AB+' | 'AB-';
  phoneNumbers?: { label: string; number: string }[];
  email?: string;
  addresses?: { label: string; address: string }[];
  profilePhoto?: string;
  favorite: boolean;
  notes?: string;
}

const personSchema = new Schema<IPerson>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  nickname: { type: String, required: false },
  relationship: { type: String, required: false }, // Father, Mother, Self, etc.
  gender: { 
    type: String, 
    enum: ['Male', 'Female', 'Other', 'Prefer not to say'],
    required: false 
  },
  dateOfBirth: { type: Date, required: false },
  bloodGroup: { 
    type: String, 
    enum: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'],
    required: false 
  },
  phoneNumbers: [{
    label: { type: String, required: true },
    number: { type: String, required: true }
  }],
  email: { type: String, required: false },
  addresses: [{
    label: { type: String, required: true },
    address: { type: String, required: true }
  }],
  profilePhoto: { type: String, required: false },
  favorite: { type: Boolean, default: false },
  notes: { type: String, required: false },
});

applyBaseSchema(personSchema);

export const Person = mongoose.model<IPerson>('Person', personSchema);
