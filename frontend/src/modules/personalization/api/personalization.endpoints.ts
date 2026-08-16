import { PersonalizationProfile, DomainAffinity, BehaviorSignal, PersonalizationPreferences, SignalType } from '../types';

const BASE_URL = 'http://localhost:5000/api/v1/personalization';

async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(BASE_URL + path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers
    }
  });
  if (!response.ok) {
    throw new Error('API Error');
  }
  const data = await response.json();
  return data.data;
}

export const personalizationApi = {
  getProfile: (): Promise<PersonalizationProfile> => fetchApi('/profile'),
  
  getPreferences: (): Promise<PersonalizationPreferences> => fetchApi('/preferences'),
  
  updatePreferences: (updates: Partial<PersonalizationPreferences>): Promise<void> => 
    fetchApi('/preferences', { method: 'PATCH', body: JSON.stringify(updates) }),
    
  getAffinities: (): Promise<DomainAffinity[]> => fetchApi('/affinities'),
  
  getSignals: (): Promise<BehaviorSignal[]> => fetchApi('/signals'),
  
  recordSignal: (signal: { signalType: SignalType; source: string; entityType?: string; entityId?: string; metadata?: any }): Promise<void> => 
    fetchApi('/signals', { method: 'POST', body: JSON.stringify(signal) }),
    
  resetPersonalization: (): Promise<void> => 
    fetchApi('/reset', { method: 'POST' })
};
