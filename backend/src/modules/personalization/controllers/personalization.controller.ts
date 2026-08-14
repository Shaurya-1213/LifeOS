import { Request, Response } from 'express';
import { sendResponse } from '../../../utils/response';
import { PersonalizationEngine } from '../../../shared/services/personalization/PersonalizationEngine';
import { PersonalizationPrivacyService } from '../../../shared/services/personalization/PersonalizationPrivacyService';
import { BehaviorSignalModel } from '../models/BehaviorSignal';
import { SignalType } from '../../../shared/constants/PersonalizationEnums';

const engine = new PersonalizationEngine();

export class PersonalizationController {
  
  public async getProfile(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user.workspaceId;
      const userId = (req as any).user.userId;
      const profile = await engine.getProfile(workspaceId, userId);
      return sendResponse({ res, data: profile || {} });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  }

  public async getPreferences(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user.workspaceId;
      const userId = (req as any).user.userId;
      const context = await PersonalizationPrivacyService.getSanitizedContext(workspaceId, userId);
      return sendResponse({ res, data: context.preferences });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  }

  public async updatePreferences(req: Request, res: Response) {
    try {
      // In a full implementation, we'd validate the req.body and update UserPreference model
      // Then sync back to PersonalizationProfile
      const workspaceId = (req as any).user.workspaceId;
      const userId = (req as any).user.userId;
      
      // Stub implementation for now
      return sendResponse({ res, data: { updated: true } });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  }

  public async getAffinities(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user.workspaceId;
      const userId = (req as any).user.userId;
      const context = await PersonalizationPrivacyService.getSanitizedContext(workspaceId, userId);
      return sendResponse({ res, data: context.domainAffinities });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  }

  public async getSignals(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user.workspaceId;
      const userId = (req as any).user.userId;
      
      const signals = await BehaviorSignalModel.find({ workspaceId, userId }).sort({ timestamp: -1 }).limit(100);
      return sendResponse({ res, data: signals });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  }

  public async recordSignal(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user.workspaceId;
      const userId = (req as any).user.userId;
      const { signalType, source, entityType, entityId, metadata } = req.body;
      
      if (!Object.values(SignalType).includes(signalType)) {
        return sendResponse({ res, status: 400, success: false, message: 'Invalid signal type' });
      }

      await engine.recordSignal(workspaceId, signalType as SignalType, source, { userId, entityType, entityId, metadata });
      return sendResponse({ res, data: { recorded: true } });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  }

  public async resetPersonalization(req: Request, res: Response) {
    try {
      const workspaceId = (req as any).user.workspaceId;
      const userId = (req as any).user.userId;
      await engine.resetPersonalization(workspaceId, userId);
      return sendResponse({ res, data: { reset: true } });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  }
}
