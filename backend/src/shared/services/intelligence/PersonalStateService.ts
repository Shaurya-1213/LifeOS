import { Task } from '../../../modules/productivity/models/Task';
import { Payment } from '../../../modules/finance/models/Payment';
import { Trip } from '../../../modules/travel/models/Trip';
import { Vehicle } from '../../../modules/vehicle/models/Vehicle';
import { ServiceRecord } from '../../../modules/vehicle/models/ServiceRecord';
import { Person } from '../../../modules/personal/models/Person';
import { DocumentModel } from '../../../modules/documents/models/Document';
import { NotificationModel } from '../../../modules/notifications/models/Notification';
import { InsightModel } from '../../../modules/intelligence/models/Insight';
import { RecommendationModel } from '../../../modules/intelligence/models/Recommendation';
import { ActivityModel } from '../../../modules/activity/models/Activity';
import { Memory } from '../../../modules/memories/models/Memory';
import { WorkflowExecutionModel } from '../../../modules/workflows/models/WorkflowExecution';

export interface PersonalState {
  currentWorkspace: string;
  currentDate: string;
  currentTime: string;
  dayOfWeek: string;
  upcomingEvents: Array<{ id: string; title: string; date?: string; type: string }>;
  overdueItems: Array<{ id: string; title: string; dueAt?: string; category: string; reason: string }>;
  pendingTasks: Array<{ id: string; title: string; priority: string; dueAt?: string; status: string }>;
  pendingPayments: Array<{ id: string; reason: string; amount: number; category: string; date: string }>;
  upcomingTrips: Array<{ id: string; title: string; startDate?: string; endDate?: string; status: string }>;
  vehicleDueItems: Array<{ vehicleName: string; serviceType: string; totalCost?: number; serviceDate?: string }>;
  recentActivity: Array<{ id: string; action: string; entityType: string; description: string; timestamp: string }>;
  unreadNotifications: Array<{ id: string; title: string; description: string; priority: number }>;
  pendingConfirmations: Array<{ id: string; workflowName: string; stepName?: string }>;
  failedAutomations: Array<{ id: string; workflowId: string; error?: string; timestamp: string }>;
  pendingSyncConflicts: Array<{ id: string; title: string }>;
  highPriorityInsights: Array<{ id: string; title: string; description: string; sourceDomain: string; priority: number }>;
  activeRecommendations: Array<{ id: string; title: string; reason: string; action: string; priority: string; priorityLevel: number }>;
  relationshipFollowUps: Array<{ id: string; name: string; relationship?: string; milestone?: string }>;
  recentMemories: Array<{ id: string; title: string; date?: string }>;
  recentDocuments: Array<{ id: string; title: string; documentType?: string; expiryDate?: string }>;
  needsAttentionCount: number;
}

export class PersonalStateService {
  /**
   * Derive a workspace-isolated personal operating state without data duplication.
   */
  public static async getPersonalState(userId: string, workspaceId: string): Promise<PersonalState> {
    const ws = workspaceId || 'default';
    const now = new Date();
    const wsFilter: any = { isDeleted: { $ne: true } };
    if (ws !== 'default') {
      wsFilter.workspaceId = ws;
    } else {
      wsFilter.workspaceId = { $in: ['default', null, undefined] };
    }

    // Days of week
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayOfWeek = days[now.getDay()];
    const currentTime = now.toTimeString().substring(0, 5); // HH:mm

    // Bounded queries with Promise.all
    const [
      tasks,
      payments,
      trips,
      vehicles,
      serviceRecords,
      persons,
      documents,
      notifications,
      insights,
      recommendations,
      activities,
      memories,
      failedExecutions
    ] = await Promise.all([
      // 1. Tasks
      Task.find(wsFilter).sort({ dueDate: 1, priority: -1 }).limit(20).lean().catch(() => []),
      // 2. Payments
      Payment.find(wsFilter).sort({ date: -1 }).limit(10).lean().catch(() => []),
      // 3. Trips
      Trip.find(wsFilter).sort({ startDate: 1 }).limit(5).lean().catch(() => []),
      // 4. Vehicles
      Vehicle.find(wsFilter).limit(5).lean().catch(() => []),
      // 5. Service records
      ServiceRecord.find(wsFilter).sort({ serviceDate: -1 }).limit(5).lean().catch(() => []),
      // 6. Persons / Contacts
      Person.find(wsFilter).limit(10).lean().catch(() => []),
      // 7. Documents
      DocumentModel.find(wsFilter).limit(10).lean().catch(() => []),
      // 8. Unread notifications
      NotificationModel.find({ isRead: false }).sort({ priority: -1, createdAt: -1 }).limit(10).lean().catch(() => []),
      // 9. Insights
      InsightModel.find({ ...wsFilter, status: 'ACTIVE', isDismissed: false }).sort({ priority: -1, importance: -1 }).limit(10).lean().catch(() => []),
      // 10. Recommendations
      RecommendationModel.find({ ...wsFilter, status: { $in: ['ACTIVE', 'VIEWED'] }, isDismissed: false }).sort({ priorityLevel: -1, importance: -1 }).limit(10).lean().catch(() => []),
      // 11. Activities
      ActivityModel.find({ workspaceId: ws }).sort({ timestamp: -1 }).limit(10).lean().catch(() => []),
      // 12. Memories
      Memory.find(wsFilter).sort({ createdAt: -1 }).limit(5).lean().catch(() => []),
      // 13. Failed Executions
      WorkflowExecutionModel.find({ workspaceId: ws, status: 'FAILED' }).sort({ completedAt: -1 }).limit(5).lean().catch(() => [])
    ]);

    // Derived Overdue Items & Pending Tasks
    const overdueItems: PersonalState['overdueItems'] = [];
    const pendingTasksList: PersonalState['pendingTasks'] = [];

    tasks.forEach((t: any) => {
      const isCompleted = t.status === 'DONE' || t.status === 'COMPLETED';
      const id = t._id?.toString() || t.id || '';
      const title = t.title || 'Untitled Task';
      const priority = t.priority || 'MEDIUM';
      const dueAt = t.dueDate ? new Date(t.dueDate).toISOString() : undefined;

      if (!isCompleted) {
        pendingTasksList.push({
          id,
          title,
          priority,
          dueAt,
          status: t.status || 'PENDING'
        });

        if (t.dueDate && new Date(t.dueDate).getTime() < now.getTime()) {
          overdueItems.push({
            id,
            title,
            dueAt,
            category: 'Task',
            reason: `Task was scheduled for ${new Date(t.dueDate).toLocaleDateString()} and is now overdue.`
          });
        }
      }
    });

    // Upcoming Trips & Events
    const upcomingTripsList: PersonalState['upcomingTrips'] = [];
    const upcomingEventsList: PersonalState['upcomingEvents'] = [];

    trips.forEach((tr: any) => {
      const id = tr._id?.toString() || tr.id || '';
      upcomingTripsList.push({
        id,
        title: tr.title,
        startDate: tr.startDate ? new Date(tr.startDate).toISOString() : undefined,
        endDate: tr.endDate ? new Date(tr.endDate).toISOString() : undefined,
        status: tr.status || 'PLANNED'
      });
      if (tr.startDate && new Date(tr.startDate).getTime() >= now.getTime()) {
        upcomingEventsList.push({
          id,
          title: `Trip: ${tr.title}`,
          date: new Date(tr.startDate).toISOString(),
          type: 'Travel'
        });
      }
    });

    // Vehicle Due Items
    const vehicleDueItemsList: PersonalState['vehicleDueItems'] = [];
    serviceRecords.forEach((sr: any) => {
      vehicleDueItemsList.push({
        vehicleName: 'Vehicle Maintenance',
        serviceType: sr.serviceType || 'Service',
        totalCost: sr.totalCost,
        serviceDate: sr.serviceDate ? new Date(sr.serviceDate).toISOString() : undefined
      });
    });

    // Relationships Follow-ups (Birthdays / Milestones)
    const relationshipFollowUpsList: PersonalState['relationshipFollowUps'] = [];
    persons.forEach((p: any) => {
      const id = p._id?.toString() || p.id || '';
      const name = `${p.firstName || ''} ${p.lastName || ''}`.trim() || 'Contact';
      if (p.dateOfBirth) {
        relationshipFollowUpsList.push({
          id,
          name,
          relationship: p.relationship,
          milestone: `Birthday on ${new Date(p.dateOfBirth).toLocaleDateString()}`
        });
      }
    });

    // Recent Documents with Expiration awareness
    const recentDocumentsList: PersonalState['recentDocuments'] = [];
    documents.forEach((d: any) => {
      const id = d._id?.toString() || d.id || '';
      recentDocumentsList.push({
        id,
        title: d.title,
        documentType: d.documentType,
        expiryDate: d.expiryDate ? new Date(d.expiryDate).toISOString() : undefined
      });
    });

    // Needs Attention Count
    const needsAttentionCount = 
      overdueItems.length + 
      notifications.filter((n: any) => (n.priority || 0) >= 4).length + 
      failedExecutions.length;

    return {
      currentWorkspace: ws,
      currentDate: now.toISOString().split('T')[0],
      currentTime,
      dayOfWeek,
      upcomingEvents: upcomingEventsList,
      overdueItems,
      pendingTasks: pendingTasksList,
      pendingPayments: payments.map((p: any) => ({
        id: p._id?.toString() || p.id || '',
        reason: p.reason || 'Payment',
        amount: p.amount || 0,
        category: p.category || 'General',
        date: p.date ? new Date(p.date).toISOString() : now.toISOString()
      })),
      upcomingTrips: upcomingTripsList,
      vehicleDueItems: vehicleDueItemsList,
      recentActivity: activities.map((a: any) => ({
        id: a._id?.toString() || a.id || '',
        action: a.action,
        entityType: a.entityType,
        description: a.description || `${a.action} ${a.entityType}`,
        timestamp: a.timestamp ? new Date(a.timestamp).toISOString() : now.toISOString()
      })),
      unreadNotifications: notifications.map((n: any) => ({
        id: n._id?.toString() || n.id || '',
        title: n.title,
        description: n.description || '',
        priority: n.priority || 2
      })),
      pendingConfirmations: [],
      failedAutomations: failedExecutions.map((fe: any) => ({
        id: fe._id?.toString() || fe.id || '',
        workflowId: fe.workflowId?.toString() || 'workflow',
        error: fe.error || 'Execution failed',
        timestamp: fe.completedAt ? new Date(fe.completedAt).toISOString() : now.toISOString()
      })),
      pendingSyncConflicts: [],
      highPriorityInsights: insights.map((i: any) => ({
        id: i._id?.toString() || i.id || '',
        title: i.title,
        description: i.description,
        sourceDomain: i.sourceDomain,
        priority: i.priority || 3
      })),
      activeRecommendations: recommendations.map((r: any) => ({
        id: r._id?.toString() || r.id || '',
        title: r.title,
        reason: r.reason || r.explanation || r.description,
        action: r.action,
        priority: r.priority || 'MEDIUM',
        priorityLevel: r.priorityLevel || 3
      })),
      relationshipFollowUps: relationshipFollowUpsList,
      recentMemories: memories.map((m: any) => ({
        id: m._id?.toString() || m.id || '',
        title: m.title || 'Memory',
        date: m.date ? new Date(m.date).toISOString() : undefined
      })),
      recentDocuments: recentDocumentsList,
      needsAttentionCount
    };
  }
}
