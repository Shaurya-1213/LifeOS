import { IIntelligenceBase } from './Intelligence';

export enum InsightType {
  SUMMARY = 'SUMMARY',
  OBSERVATION = 'OBSERVATION',
  WARNING = 'WARNING',
  MILESTONE = 'MILESTONE'
}

export enum InsightCategory {
  FINANCIAL = 'FINANCIAL',
  PRODUCTIVITY = 'PRODUCTIVITY',
  HEALTH = 'HEALTH',
  PERSONAL = 'PERSONAL',
  VEHICLE = 'VEHICLE',
  TRAVEL = 'TRAVEL',
  DOCUMENTS = 'DOCUMENTS',
  ENTERTAINMENT = 'ENTERTAINMENT',
  SYSTEM = 'SYSTEM'
}

export enum InsightSeverity {
  INFO = 'INFO',
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface IInsight extends IIntelligenceBase {
  type: InsightType;
  category: InsightCategory;
  severity: InsightSeverity;
  title: string;
  description: string;
  isDismissed?: boolean;
}
