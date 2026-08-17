import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { travelApi } from './travel.endpoints';
import { IPlace, ITrip, IBucketPlace, IVisitedPlace, IItinerary } from '../types';

export const travelKeys = {
  all: ['travel'] as const,
  dashboard: () => [...travelKeys.all, 'dashboard'] as const,
  places: () => [...travelKeys.all, 'places'] as const,
  place: (id: string) => [...travelKeys.places(), id] as const,
  trips: () => [...travelKeys.all, 'trips'] as const,
  trip: (id: string) => [...travelKeys.trips(), id] as const,
  bucket: () => [...travelKeys.all, 'bucket'] as const,
  visited: () => [...travelKeys.all, 'visited'] as const,
  itinerary: () => [...travelKeys.all, 'itinerary'] as const,
};

export const useTravelDashboard = () =>
  useQuery({ queryKey: travelKeys.dashboard(), queryFn: travelApi.getDashboard });

export const usePlaces = () =>
  useQuery({ queryKey: travelKeys.places(), queryFn: travelApi.getPlaces });

export const usePlace = (id: string) =>
  useQuery({
    queryKey: travelKeys.place(id),
    queryFn: () => travelApi.getPlaces().then(places => places.find(p => p._id === id)),
    enabled: !!id
  });

export const useTrips = () =>
  useQuery({ queryKey: travelKeys.trips(), queryFn: travelApi.getTrips });

export const useTrip = (id: string) =>
  useQuery({
    queryKey: travelKeys.trip(id),
    queryFn: () => travelApi.getTripById(id),
    enabled: !!id
  });

export const useBucketPlaces = () =>
  useQuery({ queryKey: travelKeys.bucket(), queryFn: travelApi.getBucketPlaces });

export const useVisitedPlaces = () =>
  useQuery({ queryKey: travelKeys.visited(), queryFn: travelApi.getVisitedPlaces });

export const useItineraries = (tripId?: string) =>
  useQuery({
    queryKey: travelKeys.itinerary(),
    queryFn: () => travelApi.getItineraries().then(items => tripId ? items.filter(i => i.trip === tripId) : items)
  });

export const useCreateBucketPlace = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IBucketPlace>) => travelApi.createBucketPlace(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: travelKeys.bucket() })
  });
};

export const useCreateVisitedPlace = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IVisitedPlace>) => travelApi.createVisitedPlace(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: travelKeys.visited() })
  });
};

export const useCreatePlace = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<IPlace>) => travelApi.createPlace(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: travelKeys.places() })
  });
};
