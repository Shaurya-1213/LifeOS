import { PersonalStateService, PersonalState } from './PersonalStateService';
import { RecommendationModel } from '../../../modules/intelligence/models/Recommendation';
import { Task } from '../../../modules/productivity/models/Task';

export interface DailyPlanItem {
  id: string;
  category: 'Overdue' | 'Event' | 'Task' | 'Finance' | 'Vehicle' | 'Travel' | 'Relationship' | 'Insight' | 'Recommendation' | 'Suggestion';
  title: string;
  reason: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  priorityScore: number;
  dueAt?: string;
  action?: string;
  deepLink?: string;
  dismissible: boolean;
  source: string;
  completed: boolean;
}

export interface DailyPlanResponse {
  date: string;
  greeting: string;
  summary: string;
  items: DailyPlanItem[];
  completedCount: number;
  totalCount: number;
  completionRate: number;
}

export class DailyPlanService {
  /**
   * Generates a 10-tier structured Personal Daily Operating Plan with explainable reasons.
   */
  public static async generateDailyPlan(userId: string, workspaceId: string): Promise<DailyPlanResponse> {
    const state: PersonalState = await PersonalStateService.getPersonalState(userId, workspaceId);
    const items: DailyPlanItem[] = [];
    const now = new Date();

    // Greeting determination
    const hour = now.getHours();
    let greeting = 'Good morning';
    if (hour >= 12 && hour < 17) greeting = 'Good afternoon';
    else if (hour >= 17) greeting = 'Good evening';

    // 1. Critical / Overdue items
    state.overdueItems.forEach(item => {
      items.push({
        id: `plan-overdue-${item.id}`,
        category: 'Overdue',
        title: `Overdue: ${item.title}`,
        reason: item.reason,
        priority: 'CRITICAL',
        priorityScore: 100,
        dueAt: item.dueAt,
        action: 'Resolve Task',
        deepLink: `lifeos://tasks/${item.id}`,
        dismissible: false,
        source: 'Productivity',
        completed: false
      });
    });

    // 2. Time-sensitive events (Today's upcoming events)
    state.upcomingEvents.forEach(evt => {
      items.push({
        id: `plan-event-${evt.id}`,
        category: 'Event',
        title: evt.title,
        reason: `Scheduled for today: ${evt.title}`,
        priority: 'HIGH',
        priorityScore: 90,
        dueAt: evt.date,
        action: 'View Event',
        deepLink: `lifeos://events/${evt.id}`,
        dismissible: false,
        source: evt.type,
        completed: false
      });
    });

    // 3. Important scheduled tasks
    state.pendingTasks.forEach(t => {
      const isHigh = t.priority === 'HIGH' || t.priority === 'CRITICAL' || t.priority === 'URGENT';
      items.push({
        id: `plan-task-${t.id}`,
        category: 'Task',
        title: t.title,
        reason: `Personal obligation scheduled for completion.`,
        priority: isHigh ? 'HIGH' : 'MEDIUM',
        priorityScore: isHigh ? 80 : 65,
        dueAt: t.dueAt,
        action: 'Complete Task',
        deepLink: `lifeos://tasks/${t.id}`,
        dismissible: false,
        source: 'Productivity',
        completed: false
      });
    });

    // 4. Financial deadlines & reviews
    if (state.pendingPayments.length > 0) {
      const topPayment = state.pendingPayments[0];
      items.push({
        id: `plan-fin-${topPayment.id}`,
        category: 'Finance',
        title: `Review Payment: ${topPayment.reason} ($${topPayment.amount.toFixed(2)})`,
        reason: `Recorded recent expense in ${topPayment.category}. Verify transaction balance.`,
        priority: 'MEDIUM',
        priorityScore: 70,
        dueAt: topPayment.date,
        action: 'Review Finance',
        deepLink: `lifeos://finance/${topPayment.id}`,
        dismissible: true,
        source: 'Finance',
        completed: false
      });
    }

    // 5. Vehicle / Service deadlines
    if (state.vehicleDueItems.length > 0) {
      const vItem = state.vehicleDueItems[0];
      items.push({
        id: `plan-veh-${Date.now()}`,
        category: 'Vehicle',
        title: `Vehicle Service: ${vItem.serviceType}`,
        reason: `Recorded maintenance history on ${vItem.serviceDate ? new Date(vItem.serviceDate).toLocaleDateString() : 'recent schedule'}.`,
        priority: 'MEDIUM',
        priorityScore: 60,
        action: 'Check Vehicle',
        deepLink: 'lifeos://vehicle',
        dismissible: true,
        source: 'Vehicle',
        completed: false
      });
    }

    // 6. Trip-related actions
    state.upcomingTrips.forEach(tr => {
      items.push({
        id: `plan-trip-${tr.id}`,
        category: 'Travel',
        title: `Trip Preparation: ${tr.title}`,
        reason: `Upcoming travel destination scheduled. Complete packing checklist and itinerary.`,
        priority: 'MEDIUM',
        priorityScore: 50,
        dueAt: tr.startDate,
        action: 'Open Trip',
        deepLink: `lifeos://travel/${tr.id}`,
        dismissible: true,
        source: 'Travel',
        completed: false
      });
    });

    // 7. Relationship follow-ups
    state.relationshipFollowUps.forEach(rel => {
      items.push({
        id: `plan-rel-${rel.id}`,
        category: 'Relationship',
        title: `${rel.name} (${rel.relationship || 'Contact'})`,
        reason: rel.milestone || `Stay connected with personal contact.`,
        priority: 'MEDIUM',
        priorityScore: 40,
        action: 'Send Wishes',
        deepLink: `lifeos://personal/${rel.id}`,
        dismissible: true,
        source: 'Personal',
        completed: false
      });
    });

    // 8. High-priority intelligence insights
    state.highPriorityInsights.slice(0, 2).forEach(ins => {
      items.push({
        id: `plan-ins-${ins.id}`,
        category: 'Insight',
        title: ins.title,
        reason: ins.description,
        priority: ins.priority >= 4 ? 'HIGH' : 'MEDIUM',
        priorityScore: 30,
        action: 'View Insight',
        deepLink: 'lifeos://intelligence',
        dismissible: true,
        source: ins.sourceDomain,
        completed: false
      });
    });

    // 9. Personalized Recommendations
    state.activeRecommendations.slice(0, 3).forEach(rec => {
      items.push({
        id: `plan-rec-${rec.id}`,
        category: 'Recommendation',
        title: rec.title,
        reason: rec.reason,
        priority: rec.priority === 'CRITICAL' || rec.priority === 'HIGH' ? 'HIGH' : 'LOW',
        priorityScore: 20,
        action: rec.action,
        deepLink: 'lifeos://recommendations',
        dismissible: true,
        source: 'Intelligence',
        completed: false
      });
    });

    // Sort items deterministically by priorityScore descending
    items.sort((a, b) => b.priorityScore - a.priorityScore);

    const completedCount = 0;
    const totalCount = items.length;
    const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 100;

    let summary = `You have ${totalCount} action item${totalCount === 1 ? '' : 's'} today.`;
    if (state.overdueItems.length > 0) {
      summary = `Attention: ${state.overdueItems.length} overdue task${state.overdueItems.length === 1 ? '' : 's'} require immediate resolution.`;
    } else if (totalCount === 0) {
      summary = 'All clear for today. Enjoy your day or focus on long-term creative projects.';
    }

    return {
      date: now.toISOString().split('T')[0],
      greeting,
      summary,
      items,
      completedCount,
      totalCount,
      completionRate
    };
  }
}
