import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { travelApi } from './travel.endpoints';
import { IPlace, ITrip, IBucketPlace, IVisitedPlace, IItinerary } from '../types';
import { useActiveWorkspaceStore } from '@/core/workspace/ActiveWorkspaceStore';
import { useOfflineMutation } from '@/modules/sync/hooks/useOfflineMutation';

export const travelKeys = {
  all: (workspaceId: string = 'default') => ['travel', workspaceId] as const,
  dashboard: (workspaceId: string = 'default') => [...travelKeys.all(workspaceId), 'dashboard'] as const,
  places: (workspaceId: string = 'default') => [...travelKeys.all(workspaceId), 'places'] as const,
  place: (workspaceId: string = 'default', id: string = '') => [...travelKeys.places(workspaceId), id] as const,
  trips: (workspaceId: string = 'default') => [...travelKeys.all(workspaceId), 'trips'] as const,
  trip: (workspaceId: string = 'default', id: string = '') => [...travelKeys.trips(workspaceId), id] as const,
  bucket: (workspaceId: string = 'default') => [...travelKeys.all(workspaceId), 'bucket'] as const,
  visited: (workspaceId: string = 'default') => [...travelKeys.all(workspaceId), 'visited'] as const,
  itinerary: (workspaceId: string = 'default') => [...travelKeys.all(workspaceId), 'itinerary'] as const,
};

export const useTravelDashboard = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: travelKeys.dashboard(workspaceId), queryFn: travelApi.getDashboard });
};

export const usePlaces = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: travelKeys.places(workspaceId), queryFn: travelApi.getPlaces });
};

export const usePlace = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: travelKeys.place(workspaceId, id),
    queryFn: () => travelApi.getPlaces().then(places => places.find(p => p._id === id)),
    enabled: !!id
  });
};

export const useTrips = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: travelKeys.trips(workspaceId), queryFn: travelApi.getTrips });
};

export const useTrip = (id: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: travelKeys.trip(workspaceId, id),
    queryFn: () => travelApi.getTripById(id),
    enabled: !!id
  });
};

export const useBucketPlaces = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: travelKeys.bucket(workspaceId), queryFn: travelApi.getBucketPlaces });
};

export const useVisitedPlaces = () => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({ queryKey: travelKeys.visited(workspaceId), queryFn: travelApi.getVisitedPlaces });
};

export const useItineraries = (tripId?: string) => {
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useQuery({
    queryKey: travelKeys.itinerary(workspaceId),
    queryFn: () => travelApi.getItineraries().then(items => tripId ? items.filter(i => i.trip === tripId) : items)
  });
};

export const useCreateTrip = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: (data: Partial<ITrip>) => travelApi.createTrip(data),
    entityType: 'Trip',
    operationType: 'Create',
    invalidateQueryKeys: [
      travelKeys.all(workspaceId) as any,
      travelKeys.trips(workspaceId) as any,
      travelKeys.dashboard(workspaceId) as any,
    ],
  });
};

export const useUpdateTrip = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ITrip> }) => travelApi.updateTrip(id, data),
    entityType: 'Trip',
    operationType: 'Update',
    getEntityId: (vars) => vars.id,
    invalidateQueryKeys: [
      travelKeys.all(workspaceId) as any,
      travelKeys.trips(workspaceId) as any,
    ],
  });
};

export const useCreateBucketPlace = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: (data: Partial<IBucketPlace>) => travelApi.createBucketPlace(data),
    entityType: 'BucketPlace',
    operationType: 'Create',
    invalidateQueryKeys: [travelKeys.bucket(workspaceId) as any],
  });
};

export const useCreateVisitedPlace = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: (data: Partial<IVisitedPlace>) => travelApi.createVisitedPlace(data),
    entityType: 'VisitedPlace',
    operationType: 'Create',
    invalidateQueryKeys: [travelKeys.visited(workspaceId) as any],
  });
};

export const useCreatePlace = () => {
  const queryClient = useQueryClient();
  const workspaceId = useActiveWorkspaceStore((s) => s.activeWorkspaceId);
  return useOfflineMutation({
    mutationFn: (data: Partial<IPlace>) => travelApi.createPlace(data),
    entityType: 'Place',
    operationType: 'Create',
    invalidateQueryKeys: [travelKeys.places(workspaceId) as any],
  });
};
