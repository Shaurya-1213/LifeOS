import { TriggerRuleModel } from '../../../modules/workflows/models/TriggerRule';
import { AutomationEngine } from './AutomationEngine';
import { EventBus } from '../EventBus';

export class TriggerEngine {
  // Listen to EventBus, map to active Workflow Triggers, and invoke AutomationEngine.
  static async handleEvent(eventName: string, payload: any): Promise<void> {
    const triggers = await TriggerRuleModel.find({ 
      triggerType: 'Event', 
      'config.eventName': eventName, 
      isActive: true 
    });

    const engine = new AutomationEngine();

    for (const trigger of triggers) {
      await engine.executeWorkflow(trigger.workflowId.toString(), trigger.userId, payload);
    }
  }
}
