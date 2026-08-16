import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { vehicleApi } from './vehicle.endpoints';
import { IVehicle } from '../types';

export const vehicleKeys = {
  all: ['vehicle'] as const,
  dashboard: () => [...vehicleKeys.all, 'dashboard'] as const,
  analytics: () => [...vehicleKeys.all, 'analytics'] as const,
  vehicles: () => [...vehicleKeys.all, 'vehicles'] as const,
};

export const useVehicleDashboard = () => useQuery({ queryKey: vehicleKeys.dashboard(), queryFn: vehicleApi.getDashboard });
export const useVehicleAnalytics = () => useQuery({ queryKey: vehicleKeys.analytics(), queryFn: vehicleApi.getAnalytics });
export const useVehicles = () => useQuery({ queryKey: vehicleKeys.vehicles(), queryFn: vehicleApi.getVehicles });
export const useVehicle = (id: string) => useQuery({ queryKey: [...vehicleKeys.vehicles(), id], queryFn: () => vehicleApi.getVehicleById(id), enabled: !!id });
export const useCreateVehicle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: vehicleApi.createVehicle,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vehicleKeys.vehicles() });
      queryClient.invalidateQueries({ queryKey: vehicleKeys.dashboard() });
    }
  });
};
export const useUpdateVehicle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<IVehicle> }) => vehicleApi.updateVehicle(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vehicleKeys.vehicles() });
      queryClient.invalidateQueries({ queryKey: vehicleKeys.dashboard() });
    }
  });
};
export const useDeleteVehicle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: vehicleApi.deleteVehicle,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: vehicleKeys.vehicles() });
      queryClient.invalidateQueries({ queryKey: vehicleKeys.dashboard() });
    }
  });
};
