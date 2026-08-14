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
    
    if (!q || typeof q !== 'string') {
      return res.status(400).json({ success: false, message: 'Query parameter "q" is required' });
    }

    const searchService = new GlobalSearchService();
    
    const options = {
      limit: limit ? parseInt(limit as string, 10) : 50,
      offset: offset ? parseInt(offset as string, 10) : 0,
      favoritesOnly: favoritesOnly === 'true',
      entityTypes: entityTypes ? (entityTypes as string).split(',') : undefined
    };

    const response = await searchService.execute(q, options);
    response.topResults = await SearchPersonalizationService.applyPersonalization('workspace123', 'user123', response.topResults);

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
        averageExecutionTime: 0, // Mock
        slowestProvider: 'none', // Mock
        largestProvider: 'none', // Mock
        cacheStatus: 'inactive', // Mock
        indexVersion: '1.0'
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const saveSearch = async (req: Request, res: Response) => {
  try {
    const { title, query, filters, pinned } = req.body;
    // req.user would typically provide createdBy/userId
    const saved = await SavedSearchModel.create({
      title, query, filters, pinned, createdBy: 'user123'
    });
    
    EventBus.getInstance().publish('Search:SavedSearchCreated', { savedId: saved._id });
    
    res.status(201).json({ success: true, data: saved });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getSavedSearches = async (req: Request, res: Response) => {
  try {
    const searches = await SavedSearchModel.find({ createdBy: 'user123', isDeleted: false });
    res.status(200).json({ success: true, data: searches });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const logAnalytics = async (req: Request, res: Response) => {
  try {
    // req.user would provide userId
    await SearchAnalyticsService.logSearch(req.body, 'user123');
    res.status(200).json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updatePreferences = async (req: Request, res: Response) => {
  try {
    // req.user would provide userId
    const prefs = await SearchPreferencesModel.findOneAndUpdate(
      { userId: 'user123' },
      req.body,
      { new: true, upsert: true }
    );
    res.status(200).json({ success: true, data: prefs });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
