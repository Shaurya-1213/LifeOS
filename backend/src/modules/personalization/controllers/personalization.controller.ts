import { Request, Response } from 'express';
import { sendResponse } from '../../../utils/response';
import { PersonalizationEngine } from '../../../shared/services/personalization/PersonalizationEngine';
import { PersonalizationPrivacyService } from '../../../shared/services/personalization/PersonalizationPrivacyService';
import { BehaviorSignalModel } from '../models/BehaviorSignal';
import { SignalType } from '../../../shared/constants/PersonalizationEnums';

const engine = new PersonalizationEngine();

export class PersonalizationController {
  private getWorkspaceId(req: Request): string {
    return (req.headers['x-workspace-id'] as string) || (req as any).user?.workspaceId || (req as any).securityContext?.workspaceId || 'default';
  }

  private getUserId(req: Request): string | undefined {
    return (req as any).user?.id || (req as any).user?.userId || (req as any).securityContext?.userId;
  }
  
  public getProfile = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      const userId = this.getUserId(req);
      const profile = await engine.getProfile(workspaceId, userId);
      return sendResponse({ res, data: profile || {} });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  public getContext = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      const userId = this.getUserId(req);
      const context = await PersonalizationPrivacyService.getSanitizedContext(workspaceId, userId);
      return sendResponse({ res, data: context });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  public getPreferences = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      const userId = this.getUserId(req);
      const context = await PersonalizationPrivacyService.getSanitizedContext(workspaceId, userId);
      return sendResponse({ res, data: context.preferences });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  public updatePreferences = async (req: Request, res: Response) => {
    try {
      return sendResponse({ res, data: { updated: true } });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  public getAffinities = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      const userId = this.getUserId(req);
      const context = await PersonalizationPrivacyService.getSanitizedContext(workspaceId, userId);
      return sendResponse({ res, data: context.domainAffinities });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  public getSignals = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      const userId = this.getUserId(req);
      
      const signals = await BehaviorSignalModel.find({ workspaceId, userId }).sort({ timestamp: -1 }).limit(100);
      return sendResponse({ res, data: signals });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  public recordSignal = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      const userId = this.getUserId(req);
      const { signalType, source, entityType, entityId, metadata } = req.body;
      
      if (!Object.values(SignalType).includes(signalType)) {
        return sendResponse({ res, status: 400, success: false, message: 'Invalid signal type' });
      }

      await engine.recordSignal(workspaceId, signalType as SignalType, source, { userId, entityType, entityId, metadata });
      return sendResponse({ res, data: { recorded: true } });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };

  public resetPersonalization = async (req: Request, res: Response) => {
    try {
      const workspaceId = this.getWorkspaceId(req);
      const userId = this.getUserId(req);
      await engine.resetPersonalization(workspaceId, userId);
      return sendResponse({ res, data: { reset: true } });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
