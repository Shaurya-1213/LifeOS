import { BaseService } from '../../../shared/services/BaseService';
import {
  CompanyRepository,
  ProjectRepository,
  BusinessIdeaRepository,
  ClientRepository,
  MeetingRepository
} from '../repositories/business.repository';
import { ICompany } from '../models/Company';
import { IProject } from '../models/Project';
import { IBusinessIdea } from '../models/BusinessIdea';
import { IClient } from '../models/Client';
import { IMeeting } from '../models/Meeting';
import { ITimelineProvider, ITimelineEvent, TimelineAggregationService } from '../../../shared/services/TimelineAggregationService';
import { ProjectStatus } from '../../../shared/constants/BusinessEnums';

export class CompanyService extends BaseService<ICompany> {
  constructor(protected readonly repo: CompanyRepository) {
    super(repo);
  }
}

export class ProjectService extends BaseService<IProject> {
  constructor(protected readonly repo: ProjectRepository) {
    super(repo);
  }
}

export class BusinessIdeaService extends BaseService<IBusinessIdea> {
  constructor(protected readonly repo: BusinessIdeaRepository) {
    super(repo);
  }
}

export class ClientService extends BaseService<IClient> {
  constructor(protected readonly repo: ClientRepository) {
    super(repo);
  }
}

export class MeetingService extends BaseService<IMeeting> {
  constructor(protected readonly repo: MeetingRepository) {
    super(repo);
  }
}

// --- Timeline Provider ---
export class BusinessTimelineProvider implements ITimelineProvider {
  constructor(
    private companyRepo: CompanyRepository,
    private projectRepo: ProjectRepository,
    private ideaRepo: BusinessIdeaRepository,
    private meetingRepo: MeetingRepository,
    private clientRepo: ClientRepository
  ) {}

  async getEvents(userId: string, startDate?: Date, endDate?: Date): Promise<ITimelineEvent[]> {
    const filter = { createdBy: userId, isDeleted: false };
    const events: ITimelineEvent[] = [];

    const companies = await this.companyRepo.findAll(filter);
    companies.forEach(c => {
      events.push({
        id: `comp_${c._id}`,
        type: 'Business',
        title: `Company Added: ${c.name}`,
        date: c.createdAt,
        imageUrl: c.logo,
        meta: { action: 'Company Created' }
      });
    });

    const projects = await this.projectRepo.findAll(filter);
    projects.forEach(p => {
      events.push({
        id: `proj_start_${p._id}`,
        type: 'Business',
        title: `Project Started: ${p.name}`,
        date: p.startDate || p.createdAt,
        meta: { action: 'Project Started' }
      });
      if (p.completedDate) {
        events.push({
          id: `proj_end_${p._id}`,
          type: 'Business',
          title: `Project Completed: ${p.name}`,
          date: p.completedDate,
          meta: { action: 'Project Completed' }
        });
      }
    });

    const ideas = await this.ideaRepo.findAll(filter);
    ideas.forEach(i => {
      events.push({
        id: `idea_${i._id}`,
        type: 'Business',
        title: `Idea Created: ${i.title}`,
        date: i.createdAt,
        meta: { action: 'Idea Created' }
      });
    });

    const meetings = await this.meetingRepo.findAll(filter);
    meetings.forEach(m => {
      events.push({
        id: `meet_${m._id}`,
        type: 'Business',
        title: `Meeting: ${m.title}`,
        date: m.meetingDate,
        meta: { action: 'Meeting Scheduled' }
      });
    });

    return events.filter(e => {
      if (startDate && e.date < startDate) return false;
      if (endDate && e.date > endDate) return false;
      return true;
    });
  }
}

// --- Analytics Service ---
export class BusinessAnalyticsService {
  constructor(
    private companyRepo: CompanyRepository,
    private projectRepo: ProjectRepository,
    private ideaRepo: BusinessIdeaRepository,
    private clientRepo: ClientRepository,
    private meetingRepo: MeetingRepository
  ) {}

  async getAnalytics(userId: string) {
    const filter = { createdBy: userId, isDeleted: false };
    const [companies, projects, ideas, clients, meetings] = await Promise.all([
      this.companyRepo.findAll(filter),
      this.projectRepo.findAll(filter),
      this.ideaRepo.findAll(filter),
      this.clientRepo.findAll(filter),
      this.meetingRepo.findAll(filter)
    ]);

    const activeProjects = projects.filter(p => p.status === ProjectStatus.Active);
    const completedProjects = projects.filter(p => p.status === ProjectStatus.Completed);

    let estimatedBudget = 0;
    let actualCost = 0;
    projects.forEach(p => {
      estimatedBudget += p.budget || 0;
      actualCost += p.actualCost || 0;
    });

    return {
      companies: companies.length,
      projects: projects.length,
      ideas: ideas.length,
      clients: clients.length,
      meetings: meetings.length,
      activeProjects: activeProjects.length,
      completedProjects: completedProjects.length,
      ideasByStage: [], // mock for now
      monthlyActivity: [], // mock
      estimatedBudget,
      actualCost,
      businessGrowth: 0, // mock
      topClients: [] // mock
    };
  }
}

// --- Dashboard Service ---
export class BusinessDashboardService {
  constructor(
    private companyRepo: CompanyRepository,
    private projectRepo: ProjectRepository,
    private meetingRepo: MeetingRepository,
    private ideaRepo: BusinessIdeaRepository,
    private timelineService: TimelineAggregationService,
    private analyticsService: BusinessAnalyticsService
  ) {}

  async getDashboardSummary(userId: string) {
    const filter = { createdBy: userId, isDeleted: false };
    const [companies, projects, meetings, ideas, timelinePreview, analytics] = await Promise.all([
      this.companyRepo.findAll(filter),
      this.projectRepo.findAll(filter),
      this.meetingRepo.findAll(filter),
      this.ideaRepo.findAll(filter),
      this.timelineService.getTimeline(userId).then(t => t.slice(0, 10)),
      this.analyticsService.getAnalytics(userId)
    ]);

    const activeProjects = projects.filter(p => p.status === ProjectStatus.Active);
    const upcomingMeetings = [...meetings]
      .filter(m => m.meetingDate.getTime() > Date.now())
      .sort((a, b) => a.meetingDate.getTime() - b.meetingDate.getTime())
      .slice(0, 5);

    const recentIdeas = [...ideas]
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 5);

    return {
      companies,
      activeProjects,
      upcomingMeetings,
      recentIdeas,
      recentDocuments: [], // mock
      businessExpenses: [], // mock
      timelinePreview,
      analyticsSnapshot: analytics
    };
  }
}
