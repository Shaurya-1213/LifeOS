import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { personalApi } from './personal.endpoints';
import { 
  IPerson,
  IDoctor,
  IHospital,
  IMedicalRecord,
  IRelationship,
  IEmergencyContact,
  IInsurance
} from '../types';

export const personalKeys = {
  all: ['personal'] as const,
  dashboard: () => [...personalKeys.all, 'dashboard'] as const,
  persons: () => [...personalKeys.all, 'persons'] as const,
  personDetails: (id: string) => [...personalKeys.persons(), id] as const,
  doctors: () => [...personalKeys.all, 'doctors'] as const,
  hospitals: () => [...personalKeys.all, 'hospitals'] as const,
  medicalRecords: () => [...personalKeys.all, 'medicalRecords'] as const,
  medicalRecordDetails: (id: string) => [...personalKeys.medicalRecords(), id] as const,
  relationships: () => [...personalKeys.all, 'relationships'] as const,
  emergencyContacts: () => [...personalKeys.all, 'emergencyContacts'] as const,
  insurances: () => [...personalKeys.all, 'insurances'] as const,
};

// --- Dashboard ---
export const useHealthDashboard = () => {
  return useQuery({
    queryKey: personalKeys.dashboard(),
    queryFn: personalApi.getDashboard,
  });
};

// --- Person ---
export const usePersons = () => {
  return useQuery({
    queryKey: personalKeys.persons(),
    queryFn: personalApi.getPersons,
  });
};

export const usePersonDetails = (id: string) => {
  return useQuery({
    queryKey: personalKeys.personDetails(id),
    queryFn: () => personalApi.getPersonById(id),
    enabled: !!id,
  });
};

export const useCreatePerson = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: personalApi.createPerson,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.persons() });
      queryClient.invalidateQueries({ queryKey: personalKeys.dashboard() });
    },
  });
};

export const useUpdatePerson = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IPerson> }) => personalApi.updatePerson(id, data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: personalKeys.persons() });
      queryClient.invalidateQueries({ queryKey: personalKeys.personDetails(variables.id) });
      queryClient.invalidateQueries({ queryKey: personalKeys.dashboard() });
    },
  });
};

export const useDeletePerson = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: personalApi.deletePerson,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.persons() });
      queryClient.invalidateQueries({ queryKey: personalKeys.dashboard() });
    },
  });
};

// --- Doctor ---
export const useDoctors = () => {
  return useQuery({
    queryKey: personalKeys.doctors(),
    queryFn: personalApi.getDoctors,
  });
};

// --- Hospital ---
export const useHospitals = () => {
  return useQuery({
    queryKey: personalKeys.hospitals(),
    queryFn: personalApi.getHospitals,
  });
};

// --- Medical Record ---
export const useMedicalRecords = () => {
  return useQuery({
    queryKey: personalKeys.medicalRecords(),
    queryFn: personalApi.getMedicalRecords,
  });
};

export const useCreateMedicalRecord = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: personalApi.createMedicalRecord,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.medicalRecords() });
      queryClient.invalidateQueries({ queryKey: personalKeys.dashboard() });
    },
  });
};

export const useUpdateMedicalRecord = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IMedicalRecord> }) => personalApi.updateMedicalRecord(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.medicalRecords() });
      queryClient.invalidateQueries({ queryKey: personalKeys.dashboard() });
    },
  });
};

// --- Relationship ---
export const useRelationships = () => {
  return useQuery({
    queryKey: personalKeys.relationships(),
    queryFn: personalApi.getRelationships,
  });
};

export const useCreateRelationship = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: personalApi.createRelationship,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.relationships() });
    },
  });
};

export const useUpdateRelationship = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IRelationship> }) => personalApi.updateRelationship(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.relationships() });
    },
  });
};

// --- Emergency Contact ---
export const useEmergencyContacts = () => {
  return useQuery({
    queryKey: personalKeys.emergencyContacts(),
    queryFn: personalApi.getEmergencyContacts,
  });
};

export const useCreateEmergencyContact = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: personalApi.createEmergencyContact,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.emergencyContacts() });
    },
  });
};

export const useUpdateEmergencyContact = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IEmergencyContact> }) => personalApi.updateEmergencyContact(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.emergencyContacts() });
    },
  });
};

// --- Insurance ---
export const useInsurances = () => {
  return useQuery({
    queryKey: personalKeys.insurances(),
    queryFn: personalApi.getInsurances,
  });
};

export const useCreateInsurance = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: personalApi.createInsurance,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.insurances() });
      queryClient.invalidateQueries({ queryKey: personalKeys.dashboard() });
    },
  });
};

export const useUpdateInsurance = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IInsurance> }) => personalApi.updateInsurance(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.insurances() });
      queryClient.invalidateQueries({ queryKey: personalKeys.dashboard() });
    },
  });
};
