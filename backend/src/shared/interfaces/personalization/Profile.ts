import { DomainAffinity } from './Affinity';
import { PersonalizationPreferences } from './Preferences';

export interface PersonalizationProfile {
  userId?: string;
  workspaceId: string;
  preferences: PersonalizationPreferences;
  domainAffinities: DomainAffinity[];
  dashboardPreferences: Record<string, any>;
  searchPreferences: Record<string, any>;
  notificationPreferences: Record<string, any>;
  intelligencePreferences: Record<string, any>;
  assistantPreferences: Record<string, any>;
  updatedAt: Date;
}

export interface PersonalizationContext {
  preferences: PersonalizationPreferences;
  domainAffinities: DomainAffinity[];
  dashboardPreferences: Record<string, any>;
  searchPreferences: Record<string, any>;
  notificationPreferences: Record<string, any>;
  intelligencePreferences: Record<string, any>;
  assistantPreferences: Record<string, any>;
}
