import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { personalizationApi } from './personalization.endpoints';
import { SignalType } from '../types';

export const usePersonalizationProfile = () => {
  return useQuery({
    queryKey: ['personalizationProfile'],
    queryFn: personalizationApi.getProfile
  });
};

export const useDomainAffinities = () => {
  return useQuery({
    queryKey: ['domainAffinities'],
    queryFn: personalizationApi.getAffinities
  });
};

export const useBehaviorSignals = () => {
  return useQuery({
    queryKey: ['behaviorSignals'],
    queryFn: personalizationApi.getSignals
  });
};

export const useRecordSignal = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: personalizationApi.recordSignal,
    onSuccess: () => {
      // Background invalidation
      queryClient.invalidateQueries({ queryKey: ['domainAffinities'] });
      queryClient.invalidateQueries({ queryKey: ['behaviorSignals'] });
    }
  });
};

export const useResetPersonalization = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: personalizationApi.resetPersonalization,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['personalizationProfile'] });
      queryClient.invalidateQueries({ queryKey: ['domainAffinities'] });
      queryClient.invalidateQueries({ queryKey: ['behaviorSignals'] });
    }
  });
};
