import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { vehicleApi } from './vehicle.endpoints';
import {
  IVehicle,
  IServiceRecord,
  IFuelLog,
  IRepairRecord,
  IPollutionCertificate,
  IChallan
} from '../types';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useOfflineMutation } from '@/modules/sync/hooks/useOfflineMutation';

export const vehicleKeys = {
  all: (workspaceId: string = 'default') => ['vehicle', workspaceId] as const,
  dashboard: (workspaceId: string = 'default') => [...vehicleKeys.all(workspaceId), 'dashboard'] as const,
  analytics: (workspaceId: string = 'default') => [...vehicleKeys.all(workspaceId), 'analytics'] as const,
  vehicles: (workspaceId: string = 'default') => [...vehicleKeys.all(workspaceId), 'vehicles'] as const,
  vehicle: (workspaceId: string = 'default', id: string = '') => [...vehicleKeys.vehicles(workspaceId), id] as const,
  services: (workspaceId: string = 'default') => [...vehicleKeys.all(workspaceId), 'services'] as const,
  fuel: (workspaceId: string = 'default') => [...vehicleKeys.all(workspaceId), 'fuel'] as const,
  repairs: (workspaceId: string = 'default') => [...vehicleKeys.all(workspaceId), 'repairs'] as const,
  pollution: (workspaceId: string = 'default') => [...vehicleKeys.all(workspaceId), 'pollution'] as const,
  challans: (workspaceId: string = 'default') => [...vehicleKeys.all(workspaceId), 'challans'] as const,
};

export const useVehicleDashboard = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: vehicleKeys.dashboard(workspaceId), queryFn: vehicleApi.getDashboard });
};

export const useVehicleAnalytics = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: vehicleKeys.analytics(workspaceId), queryFn: vehicleApi.getAnalytics });
};

export const useVehicles = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: vehicleKeys.vehicles(workspaceId), queryFn: vehicleApi.getVehicles });
};

export const useVehicle = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: vehicleKeys.vehicle(workspaceId, id), queryFn: () => vehicleApi.getVehicleById(id), enabled: !!id });
};

export const useCreateVehicle = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: (data: Partial<IVehicle>) => vehicleApi.createVehicle(data),
    entityType: 'Vehicle',
    operationType: 'Create',
    invalidateQueryKeys: [
      vehicleKeys.all(workspaceId) as any,
      vehicleKeys.vehicles(workspaceId) as any,
      vehicleKeys.dashboard(workspaceId) as any,
      vehicleKeys.analytics(workspaceId) as any,
    ],
  });
};

export const useUpdateVehicle = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IVehicle> }) => vehicleApi.updateVehicle(id, data),
    entityType: 'Vehicle',
    operationType: 'Update',
    getEntityId: (vars) => vars.id,
    invalidateQueryKeys: [
      vehicleKeys.all(workspaceId) as any,
      vehicleKeys.vehicles(workspaceId) as any,
      vehicleKeys.dashboard(workspaceId) as any,
      vehicleKeys.analytics(workspaceId) as any,
    ],
  });
};

export const useDeleteVehicle = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (id: string) => vehicleApi.deleteVehicle(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vehicleKeys.vehicles(workspaceId) })
  });
};

export const useServiceRecords = (vehicleId?: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: vehicleKeys.services(workspaceId),
    queryFn: () => vehicleApi.getServiceRecords().then(records => vehicleId ? records.filter(r => r.vehicle === vehicleId) : records)
  });
};

export const useFuelLogs = (vehicleId?: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: vehicleKeys.fuel(workspaceId),
    queryFn: () => vehicleApi.getFuelLogs().then(logs => vehicleId ? logs.filter(l => l.vehicle === vehicleId) : logs)
  });
};

export const useRepairRecords = (vehicleId?: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: vehicleKeys.repairs(workspaceId),
    queryFn: () => vehicleApi.getRepairRecords().then(records => vehicleId ? records.filter(r => r.vehicle === vehicleId) : records)
  });
};

export const usePollutionCertificates = (vehicleId?: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: vehicleKeys.pollution(workspaceId),
    queryFn: () => vehicleApi.getPollutionCertificates().then(certs => vehicleId ? certs.filter(c => c.vehicle === vehicleId) : certs)
  });
};

export const useChallans = (vehicleId?: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: vehicleKeys.challans(workspaceId),
    queryFn: () => vehicleApi.getChallans().then(challans => vehicleId ? challans.filter(c => c.vehicle === vehicleId) : challans)
  });
};

export const useCreateServiceRecord = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (data: Partial<IServiceRecord>) => vehicleApi.createServiceRecord(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vehicleKeys.services(workspaceId) })
  });
};

export const useCreateFuelLog = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (data: Partial<IFuelLog>) => vehicleApi.createFuelLog(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vehicleKeys.fuel(workspaceId) })
  });
};

export const useCreateRepairRecord = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useMutation({
    mutationFn: (data: Partial<IRepairRecord>) => vehicleApi.createRepairRecord(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vehicleKeys.repairs(workspaceId) })
  });
};
