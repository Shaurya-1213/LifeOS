import { IIntelligenceBase } from './Intelligence';

export enum TrendDirection {
  UP = 'UP',
  DOWN = 'DOWN',
  FLAT = 'FLAT'
}

export interface ITrend extends IIntelligenceBase {
  metric: string;
  currentValue: number;
  previousValue: number;
  change: number;
  changePercentage: number;
  direction: TrendDirection;
  period: 'daily' | 'weekly' | 'monthly' | 'yearly';
  title: string;
  description: string;
}
