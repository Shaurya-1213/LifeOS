import { Request, Response } from 'express';
import { BaseController } from '../../../shared/controllers/BaseController';
import { sendResponse } from '../../../utils/response';
import { AuthRequest } from '../../../core/auth/auth';
import {
  DocumentCategoryService,
  DocumentTagService,
  DocumentService,
  DocumentVersionService,
  DocumentDashboardService,
  DocumentAnalyticsService
} from '../services/document.service';
import { IDocumentCategory, IDocumentTag } from '../models/CategoryTag';
import { IDocument } from '../models/Document';
import { IDocumentVersion } from '../models/DocumentVersion';

export class DocumentCategoryController extends BaseController<IDocumentCategory> {
  constructor(protected readonly categoryService: DocumentCategoryService) {
    super(categoryService);
  }
}

export class DocumentTagController extends BaseController<IDocumentTag> {
  constructor(protected readonly tagService: DocumentTagService) {
    super(tagService);
  }
}

export class DocumentController extends BaseController<IDocument> {
  constructor(protected readonly documentService: DocumentService) {
    super(documentService);
  }
}

export class DocumentVersionController extends BaseController<IDocumentVersion> {
  constructor(protected readonly versionService: DocumentVersionService) {
    super(versionService);
  }
}

export class DocumentDashboardController {
  constructor(private dashboardService: DocumentDashboardService) {}

  getDashboardSummary = async (req: AuthRequest, res: Response) => {
    try {
      const summary = await this.dashboardService.getDashboardSummary(req.user?.id as string);
      return sendResponse({ res, message: 'Fetched successfully', data: summary });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}

export class DocumentAnalyticsController {
  constructor(private analyticsService: DocumentAnalyticsService) {}

  getAnalytics = async (req: AuthRequest, res: Response) => {
    try {
      const analytics = await this.analyticsService.getAnalytics(req.user?.id as string);
      return sendResponse({ res, message: 'Fetched successfully', data: analytics });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
