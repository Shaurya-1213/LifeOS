import { useQuery } from '@tanstack/react-query';
import { vehicleApi } from './vehicle.endpoints';

export const vehicleKeys = {
  all: ['vehicle'] as const,
  dashboard: () => [...vehicleKeys.all, 'dashboard'] as const,
  analytics: () => [...vehicleKeys.all, 'analytics'] as const,
  vehicles: () => [...vehicleKeys.all, 'vehicles'] as const,
};

export const useVehicleDashboard = () => useQuery({ queryKey: vehicleKeys.dashboard(), queryFn: vehicleApi.getDashboard });
export const useVehicleAnalytics = () => useQuery({ queryKey: vehicleKeys.analytics(), queryFn: vehicleApi.getAnalytics });
export const useVehicles = () => useQuery({ queryKey: vehicleKeys.vehicles(), queryFn: vehicleApi.getVehicles });
