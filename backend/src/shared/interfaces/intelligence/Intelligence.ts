import { NavigationMetadata } from '../Search';

export interface IIntelligenceBase {
  id: string;
  sourceDomain: string;
  importance: number; // 0 to 1
  confidence: number; // 0 to 1
  createdAt: Date;
  validUntil?: Date;
  relatedEntities: { entityId: string; entityType: string; }[];
  navigationMetadata?: NavigationMetadata;
  metadata?: any;
}

export interface IntelligenceResponse {
  insights: any[];
  trends: any[];
  patterns: any[];
  anomalies: any[];
  recommendations: any[];
  executionTime: number;
}
