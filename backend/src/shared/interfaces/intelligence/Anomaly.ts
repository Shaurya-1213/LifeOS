import { IIntelligenceBase } from './Intelligence';

export enum AnomalyType {
  SPIKE = 'SPIKE',
  DROP = 'DROP',
  OUTLIER = 'OUTLIER',
  MISSING_DATA = 'MISSING_DATA'
}

export interface IAnomaly extends IIntelligenceBase {
  type: AnomalyType;
  title: string;
  description: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  expectedValue?: number;
  actualValue?: number;
  deviation?: number;
}
