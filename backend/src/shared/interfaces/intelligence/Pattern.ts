import { IIntelligenceBase } from './Intelligence';

export enum PatternType {
  FREQUENCY = 'FREQUENCY',
  CORRELATION = 'CORRELATION',
  BEHAVIORAL = 'BEHAVIORAL',
  CYCLICAL = 'CYCLICAL'
}

export interface IPattern extends IIntelligenceBase {
  type: PatternType;
  title: string;
  description: string;
  frequencyScore?: number;
  correlationScore?: number;
}
