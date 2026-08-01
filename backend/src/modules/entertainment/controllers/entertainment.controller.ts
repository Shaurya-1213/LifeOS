import { Request, Response } from 'express';
import { BaseController } from '../../../shared/controllers/BaseController';
import { sendResponse } from '../../../utils/response';
import { AuthRequest } from '../../../core/auth/auth';
import {
  GenreService,
  PlatformService,
  MediaItemService,
  EntertainmentDashboardService,
  EntertainmentAnalyticsService
} from '../services/entertainment.service';
import { IGenre } from '../models/Genre';
import { IPlatform } from '../models/Platform';
import { IMediaItem } from '../models/MediaItem';

export class GenreController extends BaseController<IGenre> {
  constructor(protected readonly genreService: GenreService) {
    super(genreService);
  }
}

export class PlatformController extends BaseController<IPlatform> {
  constructor(protected readonly platformService: PlatformService) {
    super(platformService);
  }
}

export class MediaItemController extends BaseController<IMediaItem> {
  constructor(protected readonly mediaItemService: MediaItemService) {
    super(mediaItemService);
  }
}

export class EntertainmentDashboardController {
  constructor(private dashboardService: EntertainmentDashboardService) {}

  getDashboardSummary = async (req: AuthRequest, res: Response) => {
    try {
      const summary = await this.dashboardService.getDashboardSummary(req.user?.id as string);
      return sendResponse({ res, message: 'Fetched successfully', data: summary });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}

export class EntertainmentAnalyticsController {
  constructor(private analyticsService: EntertainmentAnalyticsService) {}

  getAnalytics = async (req: AuthRequest, res: Response) => {
    try {
      const analytics = await this.analyticsService.getAnalytics(req.user?.id as string);
      return sendResponse({ res, message: 'Fetched successfully', data: analytics });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
