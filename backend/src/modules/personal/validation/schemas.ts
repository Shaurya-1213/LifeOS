import { z } from 'zod';

export const personSchema = z.object({
  body: z.object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    nickname: z.string().optional(),
    relationship: z.string().optional(),
    gender: z.enum(['Male', 'Female', 'Other', 'Prefer not to say']).optional(),
    dateOfBirth: z.string().or(z.date()).optional(),
    bloodGroup: z.enum(['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']).optional(),
    phoneNumbers: z.array(z.object({
      label: z.string(),
      number: z.string()
    })).optional(),
    email: z.string().email().optional().or(z.literal('')),
    addresses: z.array(z.object({
      label: z.string(),
      address: z.string()
    })).optional(),
    profilePhoto: z.string().optional(),
    favorite: z.boolean().optional(),
    notes: z.string().optional()
  })
});

export const doctorSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    specialization: z.string().min(1),
    phone: z.string().optional(),
    email: z.string().email().optional().or(z.literal('')),
    clinicAddress: z.string().optional(),
    hospitalId: z.string().optional(), // ObjectId
    notes: z.string().optional()
  })
});

export const hospitalSchema = z.object({
  body: z.object({
    name: z.string().min(1),
    address: z.string().min(1),
    emergencyPhone: z.string().optional(),
    generalPhone: z.string().optional(),
    website: z.string().optional(),
    notes: z.string().optional()
  })
});

export const medicalRecordSchema = z.object({
  body: z.object({
    personId: z.string().min(1), // ObjectId
    height: z.number().optional(),
    weight: z.number().optional(),
    allergies: z.array(z.string()).optional(),
    chronicDiseases: z.array(z.string()).optional(),
    currentMedicines: z.array(z.object({
      name: z.string(),
      dosage: z.string(),
      frequency: z.string(),
      startDate: z.string().or(z.date()).optional(),
      endDate: z.string().or(z.date()).optional(),
      prescribedBy: z.string().optional(), // ObjectId
      reminder: z.boolean().optional()
    })).optional(),
    vaccinations: z.array(z.object({
      name: z.string(),
      date: z.string().or(z.date()),
      nextDueDate: z.string().or(z.date()).optional()
    })).optional(),
    surgeries: z.array(z.object({
      name: z.string(),
      date: z.string().or(z.date()),
      hospitalId: z.string().optional(), // ObjectId
      notes: z.string().optional()
    })).optional(),
    doctorId: z.string().optional(), // ObjectId
    hospitalId: z.string().optional(), // ObjectId
    insuranceId: z.string().optional(), // ObjectId
    attachments: z.array(z.string()).optional(),
    nextAppointment: z.string().or(z.date()).optional(),
    reminders: z.boolean().optional(),
    notes: z.string().optional()
  })
});

export const relationshipSchema = z.object({
  body: z.object({
    personId: z.string().min(1),
    partnerName: z.string().optional(),
    partnerId: z.string().optional(),
    anniversaryDate: z.string().or(z.date()).optional(),
    
    periodTrackingEnabled: z.boolean().optional(),
    averageCycleLength: z.number().optional(),
    averagePeriodLength: z.number().optional(),
    previousCycles: z.array(z.object({
      startDate: z.string().or(z.date()),
      endDate: z.string().or(z.date()).optional(),
      cycleLength: z.number().optional(),
      periodLength: z.number().optional(),
      symptoms: z.array(z.string()).optional(),
      notes: z.string().optional()
    })).optional(),
    estimatedNextPeriod: z.string().or(z.date()).optional(),
    estimatedOvulation: z.string().or(z.date()).optional(),
    fertileWindow: z.object({
      start: z.string().or(z.date()).optional(),
      end: z.string().or(z.date()).optional()
    }).optional(),

    giftIdeas: z.array(z.string()).optional(),
    importantDates: z.array(z.object({
      title: z.string(),
      date: z.string().or(z.date()),
      reminder: z.boolean().optional()
    })).optional(),
    sharedMemories: z.array(z.string()).optional(),
    notes: z.string().optional()
  })
});

export const emergencyContactSchema = z.object({
  body: z.object({
    personId: z.string().min(1),
    contactName: z.string().min(1),
    phone: z.string().min(1),
    relationship: z.string().min(1),
    type: z.enum(['Primary', 'Secondary', 'Doctor', 'Hospital', 'Police', 'Ambulance']),
    priority: z.number()
  })
});

export const insuranceSchema = z.object({
  body: z.object({
    ownerType: z.enum(['Person', 'Vehicle', 'Asset']),
    ownerId: z.string(),
    provider: z.string().min(1),
    policyNumber: z.string().min(1),
    type: z.string().optional(),
    expiryDate: z.string().or(z.date()),
    coverage: z.number().min(0),
    nominee: z.string().optional(),
    nomineeId: z.string().optional(),
    premium: z.number().optional(),
    renewalReminder: z.boolean().optional(),
    documents: z.array(z.string()).optional(),
    notes: z.string().optional()
  })
});
