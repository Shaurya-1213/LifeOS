import { Request, Response } from 'express';
import { GlobalSearchService } from '../../../shared/services/search/GlobalSearchService';
import { EntityRegistry } from '../../../shared/services/EntityRegistry';
import { SearchIndexManager } from '../../../shared/services/search/SearchIndexManager';
import { SavedSearchModel } from '../models/SavedSearch';
import { SearchPreferencesModel } from '../models/SearchPreferences';
import { SearchAnalyticsService } from '../../../shared/services/search/SearchAnalyticsService';
import { EventBus } from '../../../shared/services/EventBus';
import { SearchPersonalizationService } from '../../../shared/services/personalization/SearchPersonalizationService';

export const globalSearch = async (req: Request, res: Response) => {
  try {
    const { q, limit, offset, favoritesOnly, entityTypes } = req.query;
    const userId = (req as any).user?.id;
    const workspaceId = (req.headers['x-workspace-id'] as string) || (req as any).securityContext?.workspaceId || 'default';
    
    if (!q || typeof q !== 'string') {
      return res.status(400).json({ success: false, message: 'Query parameter "q" is required' });
    }

    const searchService = new GlobalSearchService();
    
    const options = {
      limit: limit ? Math.max(1, Math.min(parseInt(limit as string, 10), 100)) : 50,
      offset: offset ? Math.max(0, parseInt(offset as string, 10)) : 0,
      favoritesOnly: favoritesOnly === 'true',
      entityTypes: entityTypes ? (entityTypes as string).split(',') : undefined,
      workspaceId,
    };

    const response = await searchService.execute(q, options);
    if (userId) {
      response.topResults = await SearchPersonalizationService.applyPersonalization(workspaceId, userId, response.topResults);
    }

    res.status(200).json({
      success: true,
      message: 'Search executed successfully',
      data: response
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getDiagnostics = async (req: Request, res: Response) => {
  try {
    const isHealthy = await SearchIndexManager.validate();
    const stats = await SearchIndexManager.statistics();

    res.status(200).json({
      success: true,
      data: {
        isHealthy,
        providerStatistics: stats,
        averageExecutionTime: 0,
        slowestProvider: 'none',
        largestProvider: 'none',
        cacheStatus: 'inactive',
        indexVersion: '1.0'
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const saveSearch = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const { title, query, filters, pinned } = req.body;
    const saved = await SavedSearchModel.create({
      title,
      query,
      filters,
      pinned,
      userId,
      createdBy: userId,
      workspaceId: (req.headers['x-workspace-id'] as string) || 'default',
    });
    
    EventBus.getInstance().publish('Search:SavedSearchCreated', { savedId: saved._id, userId });
    
    res.status(201).json({ success: true, data: saved });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getSavedSearches = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const filter: any = { createdBy: userId, isDeleted: false };
    if (workspaceId !== 'default') {
      filter.workspaceId = workspaceId;
    }

    const searches = await SavedSearchModel.find(filter);
    res.status(200).json({ success: true, data: searches });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const logAnalytics = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    await SearchAnalyticsService.logSearch(req.body, userId);
    res.status(200).json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updatePreferences = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const prefs = await SearchPreferencesModel.findOneAndUpdate(
      { userId },
      req.body,
      { new: true, upsert: true }
    );
    res.status(200).json({ success: true, data: prefs });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
