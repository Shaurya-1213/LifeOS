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

export const vehicleKeys = {
  all: ['vehicle'] as const,
  dashboard: () => [...vehicleKeys.all, 'dashboard'] as const,
  analytics: () => [...vehicleKeys.all, 'analytics'] as const,
  vehicles: () => [...vehicleKeys.all, 'vehicles'] as const,
  vehicle: (id: string) => [...vehicleKeys.vehicles(), id] as const,
  services: () => [...vehicleKeys.all, 'services'] as const,
  fuel: () => [...vehicleKeys.all, 'fuel'] as const,
  repairs: () => [...vehicleKeys.all, 'repairs'] as const,
  pollution: () => [...vehicleKeys.all, 'pollution'] as const,
  challans: () => [...vehicleKeys.all, 'challans'] as const,
};

export const useVehicleDashboard = () =>
  useQuery({ queryKey: vehicleKeys.dashboard(), queryFn: vehicleApi.getDashboard });

export const useVehicleAnalytics = () =>
  useQuery({ queryKey: vehicleKeys.analytics(), queryFn: vehicleApi.getAnalytics });

export const useVehicles = () =>
  useQuery({ queryKey: vehicleKeys.vehicles(), queryFn: vehicleApi.getVehicles });

export const useVehicle = (id: string) =>
  useQuery({ queryKey: vehicleKeys.vehicle(id), queryFn: () => vehicleApi.getVehicleById(id), enabled: !!id });

export const useCreateVehicle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IVehicle>) => vehicleApi.createVehicle(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vehicleKeys.vehicles() })
  });
};

export const useUpdateVehicle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IVehicle> }) => vehicleApi.updateVehicle(id, data),
    onSuccess: (res, vars) => {
      queryClient.invalidateQueries({ queryKey: vehicleKeys.vehicles() });
      queryClient.invalidateQueries({ queryKey: vehicleKeys.vehicle(vars.id) });
    }
  });
};

export const useDeleteVehicle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => vehicleApi.deleteVehicle(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vehicleKeys.vehicles() })
  });
};

export const useServiceRecords = (vehicleId?: string) =>
  useQuery({
    queryKey: vehicleKeys.services(),
    queryFn: () => vehicleApi.getServiceRecords().then(records => vehicleId ? records.filter(r => r.vehicle === vehicleId) : records)
  });

export const useFuelLogs = (vehicleId?: string) =>
  useQuery({
    queryKey: vehicleKeys.fuel(),
    queryFn: () => vehicleApi.getFuelLogs().then(logs => vehicleId ? logs.filter(l => l.vehicle === vehicleId) : logs)
  });

export const useRepairRecords = (vehicleId?: string) =>
  useQuery({
    queryKey: vehicleKeys.repairs(),
    queryFn: () => vehicleApi.getRepairRecords().then(records => vehicleId ? records.filter(r => r.vehicle === vehicleId) : records)
  });

export const usePollutionCertificates = (vehicleId?: string) =>
  useQuery({
    queryKey: vehicleKeys.pollution(),
    queryFn: () => vehicleApi.getPollutionCertificates().then(certs => vehicleId ? certs.filter(c => c.vehicle === vehicleId) : certs)
  });

export const useChallans = (vehicleId?: string) =>
  useQuery({
    queryKey: vehicleKeys.challans(),
    queryFn: () => vehicleApi.getChallans().then(challans => vehicleId ? challans.filter(c => c.vehicle === vehicleId) : challans)
  });

export const useCreateServiceRecord = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IServiceRecord>) => vehicleApi.createServiceRecord(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vehicleKeys.services() })
  });
};

export const useCreateFuelLog = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IFuelLog>) => vehicleApi.createFuelLog(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vehicleKeys.fuel() })
  });
};

export const useCreateRepairRecord = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IRepairRecord>) => vehicleApi.createRepairRecord(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: vehicleKeys.repairs() })
  });
};
