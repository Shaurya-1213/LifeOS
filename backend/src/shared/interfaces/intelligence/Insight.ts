import { IIntelligenceBase } from './Intelligence';

export enum InsightType {
  SUMMARY = 'SUMMARY',
  OBSERVATION = 'OBSERVATION',
  WARNING = 'WARNING',
  MILESTONE = 'MILESTONE',
  PATTERN = 'PATTERN',
  RECOMMENDATION = 'RECOMMENDATION'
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
  MEMORIES = 'MEMORIES',
  BUSINESS = 'BUSINESS',
  SYSTEM = 'SYSTEM'
}

export enum InsightSeverity {
  INFO = 'INFO',
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export type IntelligenceStatus = 'ACTIVE' | 'VIEWED' | 'ACCEPTED' | 'COMPLETED' | 'DISMISSED' | 'SNOOZED' | 'IGNORED' | 'EXPIRED';

export interface IInsight extends IIntelligenceBase {
  type: InsightType;
  category: InsightCategory;
  severity: InsightSeverity;
  priority: number; // 1 (Informational) to 5 (Critical)
  title: string;
  description: string;
  explanation: string; // Explains: Why is LifeOS showing this?
  action?: string;
  deepLink?: any;
  expiresAt?: Date;
  status: IntelligenceStatus;
  isDismissed?: boolean;
}
