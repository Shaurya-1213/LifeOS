import { IInsightProvider } from '../../../shared/interfaces/intelligence/Providers';
import { IInsight, InsightType, InsightCategory, InsightSeverity } from '../../../shared/interfaces/intelligence/Insight';
import { Task } from '../models/Task';

export class ProductivityInsightProvider implements IInsightProvider {
  domain = 'Productivity';

  async generateInsights(workspaceId: string): Promise<IInsight[]> {
    const insights: IInsight[] = [];
    try {
      const filter: any = { isDeleted: false, isArchived: { $ne: true } };
      if (workspaceId && workspaceId !== 'default') {
        filter.workspaceId = workspaceId;
      } else {
        filter.workspaceId = { $in: ['default', null, undefined] };
      }

      const tasks = await Task.find(filter).lean();
      const now = new Date();

      const overdueTasks = tasks.filter((t: any) => {
        const isNotDone = t.status !== 'DONE' && t.status !== 'COMPLETED';
        const isOverdue = t.dueDate && new Date(t.dueDate) < now;
        return isNotDone && isOverdue;
      });

      if (overdueTasks.length > 0) {
        const topTask = overdueTasks[0];
        const dateStr = topTask.dueDate ? new Date(topTask.dueDate).toLocaleDateString() : 'earlier';
        insights.push({
          id: `ins-productivity-overdue-${topTask._id}`,
          sourceDomain: 'Productivity',
          type: InsightType.WARNING,
          category: InsightCategory.PRODUCTIVITY,
          severity: InsightSeverity.HIGH,
          priority: 4,
          title: `${overdueTasks.length} Overdue Task${overdueTasks.length > 1 ? 's' : ''} Need Attention`,
          description: `Task "${topTask.title}" was due on ${dateStr}.`,
          explanation: `Why: LifeOS found ${overdueTasks.length} incomplete tasks past their scheduled due dates.`,
          action: 'Prioritize Tasks',
          status: 'ACTIVE',
          importance: 0.88,
          confidence: 0.95,
          createdAt: new Date(),
          relatedEntities: [{ entityId: topTask._id.toString(), entityType: 'Task' }],
          navigationMetadata: {
            stack: 'Productivity',
            screen: 'TaskList',
            params: { entityType: 'Task', entityId: topTask._id.toString() }
          }
        });
      }
    } catch (e) {
      console.error('[ProductivityInsightProvider] Error generating insights:', e);
    }
    return insights;
  }

  async health(): Promise<boolean> {
    return true;
  }
}
