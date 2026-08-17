import { apiClient } from '../../../core/api/client';
import { PersonalizationProfile, DomainAffinity, BehaviorSignal, PersonalizationPreferences, SignalType } from '../types';

export const personalizationApi = {
  getProfile: async (): Promise<PersonalizationProfile> => {
    const response = await apiClient.get<{ data: PersonalizationProfile }>('/personalization/profile');
    return response.data.data;
  },
  
  getPreferences: async (): Promise<PersonalizationPreferences> => {
    const response = await apiClient.get<{ data: PersonalizationPreferences }>('/personalization/preferences');
    return response.data.data;
  },
  
  updatePreferences: async (updates: Partial<PersonalizationPreferences>): Promise<void> => {
    await apiClient.patch('/personalization/preferences', updates);
  },
    
  getAffinities: async (): Promise<DomainAffinity[]> => {
    const response = await apiClient.get<any>('/personalization/affinities');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  
  getSignals: async (): Promise<BehaviorSignal[]> => {
    const response = await apiClient.get<any>('/personalization/signals');
    return Array.isArray(response.data?.data) ? response.data.data : (Array.isArray(response.data) ? response.data : []);
  },
  
  recordSignal: async (signal: { signalType: SignalType; source: string; entityType?: string; entityId?: string; metadata?: any }): Promise<void> => {
    await apiClient.post('/personalization/signals', signal);
  },
    
  resetPersonalization: async (): Promise<void> => {
    await apiClient.post('/personalization/reset');
  }
};
