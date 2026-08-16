import { useQuery } from '@tanstack/react-query';
import { travelApi } from './travel.endpoints';

export const travelKeys = {
  all: ['travel'] as const,
  dashboard: () => [...travelKeys.all, 'dashboard'] as const,
  places: () => [...travelKeys.all, 'places'] as const,
  trips: () => [...travelKeys.all, 'trips'] as const,
  bucket: () => [...travelKeys.all, 'bucket'] as const,
  visited: () => [...travelKeys.all, 'visited'] as const,
  itinerary: () => [...travelKeys.all, 'itinerary'] as const,
};

export const useTravelDashboard = () => useQuery({ queryKey: travelKeys.dashboard(), queryFn: travelApi.getDashboard });
export const usePlaces = () => useQuery({ queryKey: travelKeys.places(), queryFn: travelApi.getPlaces });
export const useTrips = () => useQuery({ queryKey: travelKeys.trips(), queryFn: travelApi.getTrips });
export const useTrip = (id: string) => useQuery({ queryKey: [...travelKeys.trips(), id], queryFn: () => travelApi.getTripById(id), enabled: !!id });
export const useBucketPlaces = () => useQuery({ queryKey: travelKeys.bucket(), queryFn: travelApi.getBucketPlaces });
export const useVisitedPlaces = () => useQuery({ queryKey: travelKeys.visited(), queryFn: travelApi.getVisitedPlaces });
export const useItineraries = () => useQuery({ queryKey: travelKeys.itinerary(), queryFn: travelApi.getItineraries });
