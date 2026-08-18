import { WorkflowModel } from '../../../modules/workflows/models/Workflow';
import { AutomationEngine } from './AutomationEngine';

export class WorkflowSchedulerService {
  private static instance: WorkflowSchedulerService;
  private timer: NodeJS.Timeout | null = null;
  private isRunning = false;

  private constructor() {}

  public static getInstance(): WorkflowSchedulerService {
    if (!WorkflowSchedulerService.instance) {
      WorkflowSchedulerService.instance = new WorkflowSchedulerService();
    }
    return WorkflowSchedulerService.instance;
  }

  public start(intervalMs: number = 60000): void {
    if (this.timer) return;
    this.timer = setInterval(() => {
      this.tick().catch(err => console.error('WorkflowSchedulerService tick error:', err));
    }, intervalMs);
    // Immediate initial tick
    this.tick().catch(err => console.error('WorkflowSchedulerService initial tick error:', err));
  }

  public stop(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  public async tick(): Promise<void> {
    if (this.isRunning) return;
    this.isRunning = true;

    try {
      // Reconcile stale RUNNING executions (crash recovery / timeout)
      try {
        const { AutomationRecoveryService } = await import('./AutomationRecoveryService');
        await AutomationRecoveryService.getInstance().reconcileStaleExecutions();
      } catch (recErr) {
        console.warn('AutomationRecoveryService reconciliation skipped:', recErr);
      }

      const now = new Date();
      const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday, ...
      const currentHours = now.getHours().toString().padStart(2, '0');
      const currentMinutes = now.getMinutes().toString().padStart(2, '0');
      const currentTimeStr = `${currentHours}:${currentMinutes}`;
      const dateWindowKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}_${currentHours}:${currentMinutes}`;

      // Query active SCHEDULED workflows
      const query: any = {
        isActive: true,
        'trigger.type': 'SCHEDULED',
        'trigger.enabled': { $ne: false }
      };
      const workflows = await WorkflowModel.find(query);

      const engine = new AutomationEngine();

      for (const workflow of workflows) {
        const schedule = workflow.trigger.schedule;
        if (!schedule) continue;

        let shouldRun = false;

        // Check daysOfWeek
        if (schedule.daysOfWeek && Array.isArray(schedule.daysOfWeek) && schedule.daysOfWeek.length > 0) {
          if (!schedule.daysOfWeek.includes(currentDay)) {
            continue;
          }
        }

        // Check scheduled time (e.g. "08:00")
        if (schedule.time) {
          if (schedule.time === currentTimeStr) {
            shouldRun = true;
          }
        } else if (schedule.intervalMinutes && schedule.intervalMinutes > 0) {
          const lastRun = schedule.lastRunAt ? new Date(schedule.lastRunAt).getTime() : 0;
          const diffMinutes = (now.getTime() - lastRun) / (1000 * 60);
          if (diffMinutes >= schedule.intervalMinutes) {
            shouldRun = true;
          }
        } else {
          // Default once per day
          const lastRun = schedule.lastRunAt ? new Date(schedule.lastRunAt) : null;
          const isSameDay = lastRun && lastRun.toDateString() === now.toDateString();
          if (!isSameDay) {
            shouldRun = true;
          }
        }

        if (shouldRun) {
          const idempotencyKey = `${workflow._id.toString()}:sched_${dateWindowKey}`;
          
          // Update lastRunAt on trigger schedule
          workflow.trigger.schedule = {
            ...schedule,
            lastRunAt: now
          };
          workflow.markModified('trigger');
          await workflow.save();

          await engine.executeWorkflow(
            workflow._id.toString(),
            workflow.userId,
            { scheduledAt: now.toISOString(), timezone: schedule.timezone || 'UTC' },
            {
              triggerType: 'SCHEDULED',
              idempotencyKey,
              workspaceId: workflow.workspaceId
            }
          );
        }
      }
    } finally {
      this.isRunning = false;
    }
  }
}
