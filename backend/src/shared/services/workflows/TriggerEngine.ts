import { WorkflowModel } from '../../../modules/workflows/models/Workflow';
import { AutomationEngine } from './AutomationEngine';
import { SafeConditionEvaluator } from './SafeConditionEvaluator';
import { EventBus } from '../EventBus';

export class TriggerEngine {
  private static isInitialized = false;

  /**
   * Initializes event listeners on the EventBus for common LifeOS domain events.
   */
  public static initEventListeners(): void {
    if (this.isInitialized) return;
    this.isInitialized = true;

    const eventNames = [
      'Activity:ActivityCreated',
      'Notification:NotificationCreated',
      'Travel:TripCreated',
      'Finance:PaymentCreated',
      'Vehicle:ServiceDue',
      'Intelligence:InsightCreated',
      'Sync:ConflictDetected',
      'Workflow:WorkflowFailed'
    ];

    for (const eventName of eventNames) {
      EventBus.getInstance().subscribe(eventName, async (payload: any) => {
        try {
          await TriggerEngine.handleEvent(eventName, payload);
        } catch (err) {
          console.error(`TriggerEngine error handling ${eventName}:`, err);
        }
      });
    }
  }

  /**
   * Evaluates incoming events, matches workspace-scoped triggers, and executes matching workflows.
   */
  public static async handleEvent(eventName: string, payload: any): Promise<void> {
    const workspaceId = payload?.workspaceId || 'default';
    const userId = payload?.userId || 'system';
    const eventId = payload?.eventId || payload?.id || payload?._id?.toString() || `${eventName}_${Date.now()}`;

    // 1. Query active event-driven workflows for the workspace
    const shortEventName = eventName.includes(':') ? eventName.split(':')[1] : eventName;

    const query: any = {
      isActive: true,
      $or: [
        { workspaceId },
        { workspaceId: 'default' }
      ],
      'trigger.type': { $in: ['EVENT', 'INTELLIGENCE'] },
      'trigger.enabled': { $ne: false },
      $and: [
        {
          $or: [
            { 'trigger.eventName': eventName },
            { 'trigger.eventName': shortEventName }
          ]
        }
      ]
    };

    const workflows = await WorkflowModel.find(query);

    const engine = new AutomationEngine();

    for (const workflow of workflows) {
      // 2. Evaluate trigger-level conditions
      const conditionContext = {
        triggerPayload: payload,
        event: { name: eventName, payload },
        workspaceId,
        userId: workflow.userId
      };

      if (workflow.trigger?.conditions) {
        const matches = SafeConditionEvaluator.evaluate(workflow.trigger.conditions, conditionContext);
        if (!matches) {
          continue;
        }
      }

      // 3. Execute with deterministic idempotency key
      const idempotencyKey = `${workflow._id.toString()}:${eventId}`;
      await engine.executeWorkflow(
        workflow._id.toString(),
        workflow.userId,
        payload,
        {
          triggerType: workflow.trigger.type,
          triggerEventId: eventId,
          idempotencyKey,
          workspaceId: workflow.workspaceId,
          initialVariables: { event: { name: eventName, payload } }
        }
      );
    }
  }
}
