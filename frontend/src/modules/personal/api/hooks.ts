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
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useOfflineMutation } from '@/modules/sync/hooks/useOfflineMutation';

export const personalKeys = {
  all: (workspaceId: string = 'default') => ['personal', workspaceId] as const,
  dashboard: (workspaceId: string = 'default') => [...personalKeys.all(workspaceId), 'dashboard'] as const,
  persons: (workspaceId: string = 'default') => [...personalKeys.all(workspaceId), 'persons'] as const,
  personDetails: (workspaceId: string = 'default', id: string = '') => [...personalKeys.persons(workspaceId), id] as const,
  doctors: (workspaceId: string = 'default') => [...personalKeys.all(workspaceId), 'doctors'] as const,
  hospitals: (workspaceId: string = 'default') => [...personalKeys.all(workspaceId), 'hospitals'] as const,
  medicalRecords: (workspaceId: string = 'default') => [...personalKeys.all(workspaceId), 'medicalRecords'] as const,
  medicalRecordDetails: (workspaceId: string = 'default', id: string = '') => [...personalKeys.medicalRecords(workspaceId), id] as const,
  relationships: (workspaceId: string = 'default') => [...personalKeys.all(workspaceId), 'relationships'] as const,
  emergencyContacts: (workspaceId: string = 'default') => [...personalKeys.all(workspaceId), 'emergencyContacts'] as const,
  insurances: (workspaceId: string = 'default') => [...personalKeys.all(workspaceId), 'insurances'] as const,
};

// --- Dashboard ---
export const useHealthDashboard = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: personalKeys.dashboard(workspaceId),
    queryFn: personalApi.getDashboard,
  });
};

// --- Person ---
export const usePersons = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: personalKeys.persons(workspaceId),
    queryFn: personalApi.getPersons,
  });
};

export const usePersonDetails = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: personalKeys.personDetails(workspaceId, id),
    queryFn: () => personalApi.getPersonById(id),
    enabled: !!id,
  });
};

export const useCreatePerson = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: personalApi.createPerson,
    entityType: 'Person',
    operationType: 'Create',
    invalidateQueryKeys: [
      personalKeys.all(workspaceId) as any,
      personalKeys.persons(workspaceId) as any,
      personalKeys.dashboard(workspaceId) as any,
    ],
  });
};

export const useUpdatePerson = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IPerson> }) => personalApi.updatePerson(id, data),
    entityType: 'Person',
    operationType: 'Update',
    getEntityId: (vars) => vars.id,
    invalidateQueryKeys: [
      personalKeys.all(workspaceId) as any,
      personalKeys.persons(workspaceId) as any,
      personalKeys.dashboard(workspaceId) as any,
    ],
  });
};

export const useDeletePerson = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: personalApi.deletePerson,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.persons(workspaceId) });
      queryClient.invalidateQueries({ queryKey: personalKeys.dashboard(workspaceId) });
    },
  });
};

// --- Doctor ---
export const useDoctors = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: personalKeys.doctors(workspaceId),
    queryFn: personalApi.getDoctors,
  });
};

// --- Hospital ---
export const useHospitals = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: personalKeys.hospitals(workspaceId),
    queryFn: personalApi.getHospitals,
  });
};

// --- Medical Record ---
export const useMedicalRecords = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: personalKeys.medicalRecords(workspaceId),
    queryFn: personalApi.getMedicalRecords,
  });
};

export const useCreateMedicalRecord = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: personalApi.createMedicalRecord,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.medicalRecords(workspaceId) });
      queryClient.invalidateQueries({ queryKey: personalKeys.dashboard(workspaceId) });
    },
  });
};

export const useUpdateMedicalRecord = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IMedicalRecord> }) => personalApi.updateMedicalRecord(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.medicalRecords(workspaceId) });
      queryClient.invalidateQueries({ queryKey: personalKeys.dashboard(workspaceId) });
    },
  });
};

// --- Relationship ---
export const useRelationships = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: personalKeys.relationships(workspaceId),
    queryFn: personalApi.getRelationships,
  });
};

export const useCreateRelationship = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: personalApi.createRelationship,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.relationships(workspaceId) });
    },
  });
};

export const useUpdateRelationship = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IRelationship> }) => personalApi.updateRelationship(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.relationships(workspaceId) });
    },
  });
};

// --- Emergency Contact ---
export const useEmergencyContacts = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: personalKeys.emergencyContacts(workspaceId),
    queryFn: personalApi.getEmergencyContacts,
  });
};

export const useCreateEmergencyContact = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: personalApi.createEmergencyContact,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.emergencyContacts(workspaceId) });
    },
  });
};

export const useUpdateEmergencyContact = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IEmergencyContact> }) => personalApi.updateEmergencyContact(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.emergencyContacts(workspaceId) });
    },
  });
};

// --- Insurance ---
export const useInsurances = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: personalKeys.insurances(workspaceId),
    queryFn: personalApi.getInsurances,
  });
};

export const useCreateInsurance = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: personalApi.createInsurance,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.insurances(workspaceId) });
      queryClient.invalidateQueries({ queryKey: personalKeys.dashboard(workspaceId) });
    },
  });
};

export const useUpdateInsurance = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IInsurance> }) => personalApi.updateInsurance(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: personalKeys.insurances(workspaceId) });
      queryClient.invalidateQueries({ queryKey: personalKeys.dashboard(workspaceId) });
    },
  });
};
