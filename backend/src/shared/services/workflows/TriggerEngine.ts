import { WorkflowModel } from '../../../modules/workflows/models/Workflow';
import { AutomationEngine } from './AutomationEngine';
import { SafeConditionEvaluator } from './SafeConditionEvaluator';
import { EventBus } from '../EventBus';
import { EventEnvelope, EventSource } from '../../interfaces/events/EventEnvelope';

export class TriggerEngine {
  private static isInitialized = false;
  private static readonly MAX_CHAIN_DEPTH = 5;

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
      EventBus.getInstance().subscribe(eventName, async (envelope: EventEnvelope | any) => {
        try {
          await TriggerEngine.handleEvent(eventName, envelope);
        } catch (err) {
          console.error(`TriggerEngine error handling ${eventName}:`, err);
        }
      });
    }
  }

  /**
   * Evaluates incoming events, matches workspace-scoped triggers, and executes matching workflows.
   */
  public static async handleEvent(eventName: string, envelope: EventEnvelope | any): Promise<void> {
    const rawPayload = envelope?.payload !== undefined ? envelope.payload : envelope;
    const workspaceId = envelope?.workspaceId || rawPayload?.workspaceId || 'default';
    const userId = envelope?.userId || rawPayload?.userId || 'system';
    const eventId = envelope?.eventId || rawPayload?.eventId || rawPayload?.id || `${eventName}_${Date.now()}`;
    const correlationId = envelope?.correlationId || rawPayload?.correlationId;
    const causationId = envelope?.causationId || eventId;
    const source: EventSource = envelope?.source || rawPayload?.source || 'USER';
    const depth: number = typeof envelope?.depth === 'number' ? envelope.depth : (typeof rawPayload?.depth === 'number' ? rawPayload.depth : 0);

    // Hard boundary: Infinite loop prevention
    if (depth >= this.MAX_CHAIN_DEPTH) {
      console.warn(`[TriggerEngine] Max event chain depth (${this.MAX_CHAIN_DEPTH}) reached for ${eventName}. Halting chain to prevent infinite loop.`);
      return;
    }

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
      // Loop protection: Check if trigger accepts automation-generated events
      if (source === 'AUTOMATION' && (workflow.trigger as any)?.allowAutomationSource !== true) {
        // Skip automated loop trigger unless explicitly permitted
        continue;
      }

      // 2. Evaluate trigger-level conditions
      const conditionContext = {
        triggerPayload: rawPayload,
        event: { name: eventName, payload: rawPayload, source, depth },
        workspaceId,
        userId: workflow.userId
      };

      if (workflow.trigger?.conditions) {
        const matches = SafeConditionEvaluator.evaluate(workflow.trigger.conditions, conditionContext);
        if (!matches) {
          continue;
        }
      }

      // 3. Execute with deterministic idempotency key and incremented depth
      const idempotencyKey = `${workflow._id.toString()}:${eventId}`;
      await engine.executeWorkflow(
        workflow._id.toString(),
        workflow.userId,
        rawPayload,
        {
          triggerType: workflow.trigger.type,
          triggerEventId: eventId,
          idempotencyKey,
          workspaceId: workflow.workspaceId,
          correlationId,
          causationId,
          source: 'AUTOMATION',
          depth: depth + 1,
          initialVariables: { event: { name: eventName, payload: rawPayload } }
        }
      );
    }
  }
}
