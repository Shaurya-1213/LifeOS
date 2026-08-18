import { Request, Response } from 'express';
import mongoose from 'mongoose';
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
import { PersonalizationEngine } from '../../../shared/services/personalization/PersonalizationEngine';
import { SignalType } from '../../../shared/constants/PersonalizationEnums';
import { DailyBriefService } from '../../../shared/services/intelligence/DailyBriefService';

export class IntelligenceController {
  private getWorkspaceId(req: Request): string {
    return (req.headers['x-workspace-id'] as string) || (req as any).user?.workspaceId || (req as any).securityContext?.workspaceId || 'default';
  }

  private getUserId(req: Request): string | undefined {
    return (req as any).user?.id || (req as any).user?.userId || (req as any).securityContext?.userId;
  }

  public getIntelligence = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      
      const [insights, trends, patterns, recommendations, anomalies] = await Promise.all([
        InsightModel.find({ workspaceId, status: { $ne: 'DISMISSED' }, isDismissed: false }).sort({ priority: -1, importance: -1 }).limit(10).lean(),
        TrendModel.find({ workspaceId } as any).sort({ importance: -1, confidence: -1 }).limit(10).lean(),
        PatternModel.find({ workspaceId } as any).sort({ importance: -1, confidence: -1 }).limit(10).lean(),
        RecommendationModel.find({ workspaceId, status: { $ne: 'DISMISSED' }, isDismissed: false }).sort({ priorityLevel: -1, importance: -1 }).limit(10).lean(),
        AnomalyModel.find({ workspaceId } as any).sort({ importance: -1, confidence: -1 }).limit(10).lean()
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
  };

  public getDailyBrief = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      const userId = this.getUserId(req) || 'default';
      const brief = await DailyBriefService.getDailyBrief(userId, workspaceId);
      res.status(200).json({ success: true, message: 'Success', data: brief });
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'DAILY_BRIEF_ERROR', message: error.message } });
    }
  };

  public getDashboard = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      
      // High priority items for dashboard
      const [insights, recommendations, anomalies] = await Promise.all([
        InsightModel.find({ workspaceId, status: 'ACTIVE', isDismissed: false, priority: { $gte: 3 } }).sort({ priority: -1, importance: -1 }).limit(5).lean(),
        RecommendationModel.find({ workspaceId, status: 'ACTIVE', isDismissed: false, priorityLevel: { $gte: 3 } }).sort({ priorityLevel: -1, importance: -1 }).limit(5).lean(),
        AnomalyModel.find({ workspaceId, severity: { $in: ["HIGH", "CRITICAL"] } } as any).sort({ importance: -1 }).limit(3).lean()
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
  };

  public refreshIntelligence = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      EventBus.getInstance().publish('IntelligenceRefreshStarted', { workspaceId });
      
      const engine = IntelligenceEngine.getInstance();
      const generated = await engine.generateIntelligence(workspaceId);

      // Persist results (upsert based on id or attributes)
      const insightDocs = await Promise.all(generated.insights.map(i => 
        InsightModel.findOneAndUpdate(
          { workspaceId, sourceDomain: i.sourceDomain, title: i.title, type: i.type },
          { ...i, workspaceId, status: i.status || 'ACTIVE', isDismissed: false },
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
          { ...r, workspaceId, status: r.status || 'ACTIVE', isDismissed: false },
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
  };

  public getInsights = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      const userId = this.getUserId(req);
      const { status, domain } = req.query;

      const filter: any = { workspaceId };
      if (status) {
        filter.status = status;
      } else {
        filter.status = { $ne: 'DISMISSED' };
        filter.isDismissed = { $ne: true };
      }

      if (domain && domain !== 'All') {
        filter.sourceDomain = new RegExp(`^${domain}$`, 'i');
      }

      const data = await InsightModel.find(filter).sort({ priority: -1, createdAt: -1 }).lean();
      const personalized = userId
        ? await IntelligencePersonalizationService.personalizeInsights(workspaceId, userId, data as any)
        : data;
      const response: ApiResponse<any> = { success: true, message: 'Success', data: personalized };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_ERROR', message: error.message } });
    }
  };

  public getTrends = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      const data = await TrendModel.find({ workspaceId } as any).sort({ createdAt: -1 }).lean();
      const response: ApiResponse<any> = { success: true, message: 'Success', data };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_ERROR', message: error.message } });
    }
  };

  public getPatterns = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      const { domain } = req.query;
      const filter: any = { workspaceId };
      if (domain && domain !== 'All') {
        filter.sourceDomain = new RegExp(`^${domain}$`, 'i');
      }
      const data = await PatternModel.find(filter).sort({ createdAt: -1 }).lean();
      const response: ApiResponse<any> = { success: true, message: 'Success', data };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_ERROR', message: error.message } });
    }
  };

  public getAnomalies = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      const data = await AnomalyModel.find({ workspaceId } as any).sort({ createdAt: -1 }).lean();
      const response: ApiResponse<any> = { success: true, message: 'Success', data };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_ERROR', message: error.message } });
    }
  };

  public getRecommendations = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      const userId = this.getUserId(req);
      const { status, domain } = req.query;

      const filter: any = { workspaceId };
      if (status) {
        filter.status = status;
      } else {
        filter.status = { $ne: 'DISMISSED' };
        filter.isDismissed = { $ne: true };
      }

      if (domain && domain !== 'All') {
        filter.sourceDomain = new RegExp(`^${domain}$`, 'i');
      }

      const data = await RecommendationModel.find(filter).sort({ priorityLevel: -1, createdAt: -1 }).lean();
      const personalized = userId
        ? await IntelligencePersonalizationService.personalizeRecommendations(workspaceId, userId, data as any)
        : data;
      const response: ApiResponse<any> = { success: true, message: 'Success', data: personalized };
      res.status(200).json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'INTELLIGENCE_ERROR', message: error.message } });
    }
  };

  public dismissInsight = async (req: Request, res: Response) => {
    try {
      const idStr = String(req.params.id);
      const userId = this.getUserId(req);
      const workspaceId = this.getWorkspaceId(req);

      const isMongoId = mongoose.Types.ObjectId.isValid(idStr) && idStr.length === 24;
      const query = isMongoId
        ? { _id: idStr }
        : { id: idStr };

      let doc: any = await InsightModel.findOneAndUpdate(
        query,
        { status: 'DISMISSED', isDismissed: true },
        { new: true }
      );
      if (!doc) {
        doc = await RecommendationModel.findOneAndUpdate(
          query,
          { status: 'DISMISSED', isDismissed: true },
          { new: true }
        );
      }
      if (!doc) {
        return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Insight not found' } });
      }

      // Negative feedback loop signal recording
      if (doc.sourceDomain) {
        const engine = new PersonalizationEngine();
        await engine.recordSignal(workspaceId, SignalType.InsightDismissed, 'IntelligenceController', {
          userId,
          entityType: doc.sourceDomain,
          entityId: idStr
        });
      }

      res.status(200).json({ success: true, message: 'Dismissed', data: doc });
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'DISMISS_ERROR', message: error.message } });
    }
  };

  public snoozeInsight = async (req: Request, res: Response) => {
    try {
      const idStr = String(req.params.id);
      const days = parseInt(req.body.days || '3', 10);
      const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);

      const isMongoId = mongoose.Types.ObjectId.isValid(idStr) && idStr.length === 24;
      const query = isMongoId
        ? { _id: idStr }
        : { id: idStr };

      let doc: any = await InsightModel.findOneAndUpdate(
        query,
        { status: 'SNOOZED', expiresAt },
        { new: true }
      );
      if (!doc) {
        doc = await RecommendationModel.findOneAndUpdate(
          query,
          { status: 'SNOOZED', expiresAt },
          { new: true }
        );
      }
      if (!doc) {
        return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Item not found' } });
      }
      res.status(200).json({ success: true, message: 'Snoozed', data: doc });
    } catch (error: any) {
      res.status(500).json({ success: false, error: { code: 'SNOOZE_ERROR', message: error.message } });
    }
  };
}
