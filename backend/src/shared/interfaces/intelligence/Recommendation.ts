import { IIntelligenceBase } from './Intelligence';

export enum RecommendationType {
  ACTION = 'ACTION',
  REVIEW = 'REVIEW',
  OPTIMIZATION = 'OPTIMIZATION'
}

export interface IRecommendation extends IIntelligenceBase {
  type: RecommendationType;
  title: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  reason: string;
  action: string;
  isDismissed?: boolean;
}
