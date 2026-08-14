import { Request, Response } from 'express';
import { IntelligenceEngine } from '../../../shared/services/intelligence/IntelligenceEngine';
import { EventBus } from '../../../shared/services/EventBus';
import { ApiResponse } from '../../../shared/interfaces/Responses';
import { InsightModel } from '../models/Insight';
import { TrendModel } from '../models/Trend';
import { PatternModel } from '../models/Pattern';
import { RecommendationModel } from '../models/Recommendation';
import { AnomalyModel } from '../models/Anomaly';
import { IntelligenceSnapshotModel } from '../models/IntelligenceSnapshot';
import { IntelligencePersonalizationService } from '../../../shared/services/personalization/IntelligencePersonalizationService';

export class IntelligenceController {
  public async getIntelligence(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user?.workspaceId;
      
      const [insights, trends, patterns, recommendations, anomalies] = await Promise.all([
        InsightModel.find({ workspaceId, isDismissed: false }).sort({ importance: -1, confidence: -1 }).limit(10),
        TrendModel.find({ workspaceId } as any).sort({ importance: -1, confidence: -1 }).limit(10),
        PatternModel.find({ workspaceId } as any).sort({ importance: -1, confidence: -1 }).limit(10),
        RecommendationModel.find({ workspaceId, isDismissed: false }).sort({ importance: -1, confidence: -1 }).limit(10),
        AnomalyModel.find({ workspaceId } as any).sort({ importance: -1, confidence: -1 }).limit(10)
      ]);

      const response: ApiResponse<any> = {
        success: true, message: 'Success',
        data: {
          insights,
          trends,
          patterns,
          recommendations,
          anomalies
        }
      };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_ERROR', message: error.message } });
    }
  }

  public async getDashboard(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user?.workspaceId;
      
      // High priority items for dashboard
      const [insights, recommendations, anomalies] = await Promise.all([
        InsightModel.find({ workspaceId, isDismissed: false, severity: { $in: ["HIGH", "CRITICAL"] } } as any).sort({ importance: -1 }).limit(5),
        RecommendationModel.find({ workspaceId, isDismissed: false, priority: { $in: ['HIGH', 'CRITICAL'] } }).sort({ importance: -1 }).limit(5),
        AnomalyModel.find({ workspaceId, severity: { $in: ["HIGH", "CRITICAL"] } } as any).sort({ importance: -1 }).limit(3)
      ]);

      const response: ApiResponse<any> = {
        success: true, message: 'Success',
        data: {
          insights,
          recommendations,
          anomalies
        }
      };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_ERROR', message: error.message } });
    }
  }

  public async refreshIntelligence(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user?.workspaceId || 'system';
      EventBus.getInstance().publish('IntelligenceRefreshStarted', { workspaceId });
      
      const engine = IntelligenceEngine.getInstance();
      const generated = await engine.generateIntelligence(workspaceId);

      // Persist results (upsert based on id or attributes)
      // This implementation avoids duplicates via Promise.all with upserts
      const insightDocs = await Promise.all(generated.insights.map(i => 
        InsightModel.findOneAndUpdate(
          { workspaceId, sourceDomain: i.sourceDomain, title: i.title, type: i.type },
          { ...i, workspaceId },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        )
      ));

      const trendDocs = await Promise.all(generated.trends.map(t => 
        TrendModel.findOneAndUpdate(
          { workspaceId, metric: t.metric, period: t.period },
          { ...t, workspaceId },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        )
      ));

      const patternDocs = await Promise.all(generated.patterns.map(p => 
        PatternModel.findOneAndUpdate(
          { workspaceId, sourceDomain: p.sourceDomain, title: p.title },
          { ...p, workspaceId },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        )
      ));

      const anomalyDocs = await Promise.all(generated.anomalies.map(a => 
        AnomalyModel.findOneAndUpdate(
          { workspaceId, title: a.title },
          { ...a, workspaceId },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        )
      ));

      const recommendationDocs = await Promise.all(generated.recommendations.map(r => 
        RecommendationModel.findOneAndUpdate(
          { workspaceId, title: r.title },
          { ...r, workspaceId },
          { upsert: true, new: true, setDefaultsOnInsert: true }
        )
      ));

      const { IntelligenceNotificationService } = require('../../../shared/services/intelligence/IntelligenceNotificationService');
      await IntelligenceNotificationService.processNotifications(workspaceId, generated.insights, generated.recommendations, generated.anomalies);

      await IntelligenceSnapshotModel.create({
        workspaceId,
        insightIds: insightDocs.map(d => d._id),
        trendIds: trendDocs.map(d => d._id),
        patternIds: patternDocs.map(d => d._id),
        anomalyIds: anomalyDocs.map(d => d._id),
        recommendationIds: recommendationDocs.map(d => d._id),
        executionTime: generated.executionTime
      });

      EventBus.getInstance().publish('IntelligenceRefreshCompleted', { workspaceId, executionTime: generated.executionTime });
      EventBus.getInstance().publish('InsightGenerated', { count: insightDocs.length });
      EventBus.getInstance().publish('TrendDetected', { count: trendDocs.length });
      EventBus.getInstance().publish('PatternDetected', { count: patternDocs.length });
      EventBus.getInstance().publish('AnomalyDetected', { count: anomalyDocs.length });
      EventBus.getInstance().publish('RecommendationGenerated', { count: recommendationDocs.length });

      const response: ApiResponse<any> = {
        success: true, message: 'Success',
        data: generated
      };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_REFRESH_ERROR', message: error.message } });
    }
  }

  public async getInsights(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user?.workspaceId;
      const data = await InsightModel.find({ workspaceId, isDismissed: false }).sort({ createdAt: -1 });
      const personalized = await IntelligencePersonalizationService.personalizeInsights('workspace123', (req as any).user?.userId, data as any);
      const response: ApiResponse<any> = { success: true, message: 'Success', data: personalized };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_ERROR', message: error.message } });
    }
  }

  public async getTrends(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user?.workspaceId;
      const data = await TrendModel.find({ workspaceId } as any).sort({ createdAt: -1 });
      const response: ApiResponse<any> = { success: true, message: 'Success', data };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_ERROR', message: error.message } });
    }
  }

  public async getPatterns(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user?.workspaceId;
      const data = await PatternModel.find({ workspaceId } as any).sort({ createdAt: -1 });
      const response: ApiResponse<any> = { success: true, message: 'Success', data };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_ERROR', message: error.message } });
    }
  }

  public async getAnomalies(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user?.workspaceId;
      const data = await AnomalyModel.find({ workspaceId } as any).sort({ createdAt: -1 });
      const response: ApiResponse<any> = { success: true, message: 'Success', data };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_ERROR', message: error.message } });
    }
  }

  public async getRecommendations(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user?.workspaceId;
      const data = await RecommendationModel.find({ workspaceId, isDismissed: false }).sort({ createdAt: -1 });
      const personalized = await IntelligencePersonalizationService.personalizeRecommendations('workspace123', (req as any).user?.userId, data as any);
      const response: ApiResponse<any> = { success: true, message: 'Success', data: personalized };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_ERROR', message: error.message } });
    }
  }

  public async dismissInsight(req: Request, res: Response) {
    try {
      const { id } = req.params;
      // We assume it's either an Insight or a Recommendation. 
      // Using a generic try-update for both is fine for a unified dismiss.
      let doc = await InsightModel.findByIdAndUpdate(id, { isDismissed: true }, { new: true });
      if (!doc) {
        doc = await RecommendationModel.findByIdAndUpdate(id, { isDismissed: true }, { new: true });
      }
      EventBus.getInstance().publish('InsightDismissed', { id });
      const response: ApiResponse<any> = { success: true, message: 'Success', data: doc };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_DISMISS_ERROR', message: error.message } });
    }
  }
}
