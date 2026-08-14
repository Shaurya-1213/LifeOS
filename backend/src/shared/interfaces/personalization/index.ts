export * from './Affinity';
export * from './BehaviorSignal';
export * from './Preferences';
export * from './Profile';
export * from './Providers';

export interface PersonalizationSnapshot {
  userId?: string;
  workspaceId: string;
  profile: import('./Profile').PersonalizationProfile;
  createdAt: Date;
}
