import { Request, Response } from 'express';
import { BaseController } from '../../../shared/controllers/BaseController';
import { sendResponse } from '../../../utils/response';
import { AuthRequest } from '../../../core/auth/auth';
import {
  CompanyService,
  ProjectService,
  BusinessIdeaService,
  ClientService,
  MeetingService,
  BusinessDashboardService,
  BusinessAnalyticsService
} from '../services/business.service';
import { ICompany } from '../models/Company';
import { IProject } from '../models/Project';
import { IBusinessIdea } from '../models/BusinessIdea';
import { IClient } from '../models/Client';
import { IMeeting } from '../models/Meeting';

export class CompanyController extends BaseController<ICompany> {
  constructor(protected readonly companyService: CompanyService) {
    super(companyService);
  }
}

export class ProjectController extends BaseController<IProject> {
  constructor(protected readonly projectService: ProjectService) {
    super(projectService);
  }
}

export class BusinessIdeaController extends BaseController<IBusinessIdea> {
  constructor(protected readonly ideaService: BusinessIdeaService) {
    super(ideaService);
  }
}

export class ClientController extends BaseController<IClient> {
  constructor(protected readonly clientService: ClientService) {
    super(clientService);
  }
}

export class MeetingController extends BaseController<IMeeting> {
  constructor(protected readonly meetingService: MeetingService) {
    super(meetingService);
  }
}

export class BusinessDashboardController {
  constructor(private dashboardService: BusinessDashboardService) {}

  getDashboardSummary = async (req: AuthRequest, res: Response) => {
    try {
      const summary = await this.dashboardService.getDashboardSummary(req.user?.id as string);
      return sendResponse({ res, message: 'Fetched successfully', data: summary });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}

export class BusinessAnalyticsController {
  constructor(private analyticsService: BusinessAnalyticsService) {}

  getAnalytics = async (req: AuthRequest, res: Response) => {
    try {
      const analytics = await this.analyticsService.getAnalytics(req.user?.id as string);
      return sendResponse({ res, message: 'Fetched successfully', data: analytics });
    } catch (error: any) {
      return sendResponse({ res, status: 500, success: false, message: error.message });
    }
  };
}
