import { PreferenceType, PersonalizationScope } from '../../constants/PersonalizationEnums';

export interface PersonalizationPreferences {
  [key: string]: any;
}

export interface UserPreference {
  userId?: string;
  workspaceId: string;
  type: PreferenceType;
  scope: PersonalizationScope;
  key: string;
  value: any;
  updatedAt: Date;
}
