import { TimelineEngine } from '../timeline/TimelineEngine';
import { NotificationModel } from '../../../modules/notifications/models/Notification';
import { RecommendationModel } from '../../../modules/intelligence/models/Recommendation';
import { Task } from '../../../modules/productivity/models/Task';

export interface DailyBriefResponse {
  date: string;
  greeting: string;
  timelineCount: number;
  timelineHighlights: string[];
  unreadNotificationCount: number;
  urgentNotifications: any[];
  topRecommendation?: {
    id: string;
    title: string;
    description: string;
    explanation: string;
    action: string;
    domain: string;
    navigationMetadata?: any;
  };
  unfinishedPrioritiesCount: number;
  unfinishedTasks: string[];
}

export class DailyBriefService {
  public static async getDailyBrief(userId: string, workspaceId: string): Promise<DailyBriefResponse> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const hour = new Date().getHours();
    let greeting = 'Good morning';
    if (hour >= 12 && hour < 17) greeting = 'Good afternoon';
    else if (hour >= 17) greeting = 'Good evening';

    // 1. Timeline events today
    let timelineEvents: any[] = [];
    try {
      const timelineRes = await TimelineEngine.queryTimeline(userId, {
        startDate: today,
        endDate: tomorrow,
      });
      timelineEvents = Array.isArray(timelineRes) ? timelineRes : (timelineRes as any)?.events || [];
    } catch {
      timelineEvents = [];
    }

    // 2. High priority unread notifications
    const notifFilter: any = {
      isRead: false,
      priority: { $gte: 4 }
    };
    if (userId) notifFilter.userId = userId;

    const urgentNotifications = await NotificationModel.find(notifFilter)
      .sort({ createdAt: -1 })
      .limit(3)
      .lean();

    // 3. Top active actionable recommendation
    const recFilter: any = {
      status: 'ACTIVE',
      isDismissed: false
    };
    if (workspaceId && workspaceId !== 'default') {
      recFilter.workspaceId = workspaceId;
    } else {
      recFilter.workspaceId = { $in: ['default', null, undefined] };
    }

    const topRecDoc = await RecommendationModel.findOne(recFilter)
      .sort({ priorityLevel: -1, importance: -1 })
      .lean();

    let topRecommendation: any = undefined;
    if (topRecDoc) {
      topRecommendation = {
        id: (topRecDoc as any)._id?.toString() || (topRecDoc as any).id || '',
        title: (topRecDoc as any).title,
        description: (topRecDoc as any).description,
        explanation: (topRecDoc as any).explanation || (topRecDoc as any).reason || '',
        action: (topRecDoc as any).action,
        domain: (topRecDoc as any).sourceDomain,
        navigationMetadata: (topRecDoc as any).navigationMetadata
      };
    }

    // 4. Overdue/Unfinished High Priority Tasks
    const taskFilter: any = {
      status: { $nin: ['DONE', 'COMPLETED'] },
      isDeleted: false
    };
    if (workspaceId && workspaceId !== 'default') {
      taskFilter.workspaceId = workspaceId;
    } else {
      taskFilter.workspaceId = { $in: ['default', null, undefined] };
    }

    const tasks = await Task.find(taskFilter).limit(5).lean();

    return {
      date: new Date().toDateString(),
      greeting,
      timelineCount: timelineEvents.length,
      timelineHighlights: timelineEvents.slice(0, 3).map((e: any) => e.title || e.description || 'Event'),
      unreadNotificationCount: urgentNotifications.length,
      urgentNotifications: urgentNotifications.map((n: any) => ({
        id: n._id.toString(),
        title: n.title,
        description: n.description
      })),
      topRecommendation,
      unfinishedPrioritiesCount: tasks.length,
      unfinishedTasks: tasks.slice(0, 3).map((t: any) => t.title)
    };
  }
}
