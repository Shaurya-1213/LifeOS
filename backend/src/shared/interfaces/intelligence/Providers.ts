import { IInsight } from './Insight';
import { ITrend } from './Trend';
import { IPattern } from './Pattern';
import { IRecommendation } from './Recommendation';
import { IAnomaly } from './Anomaly';

export interface IIntelligenceProvider {
  domain: string;
  health(): Promise<boolean>;
}

export interface IInsightProvider extends IIntelligenceProvider {
  generateInsights(workspaceId: string): Promise<IInsight[]>;
}

export interface ITrendProvider extends IIntelligenceProvider {
  generateTrends(workspaceId: string): Promise<ITrend[]>;
}

export interface IPatternProvider extends IIntelligenceProvider {
  generatePatterns(workspaceId: string): Promise<IPattern[]>;
}

export interface IRecommendationProvider extends IIntelligenceProvider {
  generateRecommendations(workspaceId: string): Promise<IRecommendation[]>;
}

export interface IAnomalyProvider extends IIntelligenceProvider {
  detectAnomalies(workspaceId: string): Promise<IAnomaly[]>;
}
