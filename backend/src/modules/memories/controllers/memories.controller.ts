import { Request, Response } from 'express';
import { BaseController } from '../../../shared/controllers/BaseController';
import { sendResponse } from '../../../utils/response';
import { AuthRequest } from '../../../core/auth/auth';
import {
  MemoryService,
  AlbumService,
  JournalService,
  AchievementService,
  QuoteService,
  ReflectionService,
  MemoryDashboardService
} from '../services/memories.service';
import { IMemory } from '../models/Memory';
import { IAlbum } from '../models/Album';
import { IJournal } from '../models/Journal';
import { IAchievement } from '../models/Achievement';
import { IQuote } from '../models/Quote';
import { IReflection } from '../models/Reflection';

export class MemoryController extends BaseController<IMemory> {
  constructor(protected readonly memoryService: MemoryService) {
    super(memoryService);
  }
}

export class AlbumController extends BaseController<IAlbum> {
  constructor(protected readonly albumService: AlbumService) {
    super(albumService);
  }
}

export class JournalController extends BaseController<IJournal> {
  constructor(protected readonly journalService: JournalService) {
    super(journalService);
  }
}

export class AchievementController extends BaseController<IAchievement> {
  constructor(protected readonly achievementService: AchievementService) {
    super(achievementService);
  }
}

export class QuoteController extends BaseController<IQuote> {
  constructor(protected readonly quoteService: QuoteService) {
    super(quoteService);
  }
}

export class ReflectionController extends BaseController<IReflection> {
  constructor(protected readonly reflectionService: ReflectionService) {
    super(reflectionService);
  }
}

export class MemoryDashboardController {
  constructor(private dashboardService: MemoryDashboardService) {}

  getDashboardSummary = async (req: AuthRequest, res: Response) => {
    try {
      const summary = await this.dashboardService.getDashboardSummary(req.user?.id as string);
      return sendResponse({ res, message: 'Fetched successfully', data: summary });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
