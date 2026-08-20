import { IIntelligenceBase } from './Intelligence';
import { IntelligenceStatus } from './Insight';

export enum RecommendationType {
  ACTION = 'ACTION',
  REVIEW = 'REVIEW',
  OPTIMIZATION = 'OPTIMIZATION'
}

export interface IRecommendation extends IIntelligenceBase {
  type: RecommendationType;
  title: string;
  description: string;
  explanation: string; // Explains: Why is LifeOS showing this?
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  priorityLevel: number; // 1 (Informational) to 5 (Critical)
  reason: string;
  action: string;
  deepLink?: any;
  expiresAt?: Date;
  status: IntelligenceStatus;
  isDismissed?: boolean;
  rankingScore?: number;
  dismissCount?: number;
  acceptCount?: number;
  ignoreCount?: number;
  lastInteractedAt?: Date;
}
