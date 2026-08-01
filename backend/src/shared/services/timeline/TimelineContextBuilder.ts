import { ITimelineEventData } from '../../../interfaces/timeline/Timeline';
import { ContextEngine } from '../../graph/ContextEngine';

export class TimelineContextBuilder {
  static async enrich(userId: string, event: ITimelineEventData): Promise<ITimelineEventData> {
    // Reach into the Graph Engine to attach immediate context. Depth restricted to 1.
    const engine = new ContextEngine();
    const context = await engine.getContext(userId, { originEntityId: event.entityId, depth: 1, hydrate: false });
    
    return {
      ...event,
      metadata: {
        ...event.metadata,
        graphContext: context
      },
      graphVersion: '1.0'
    };
  }
}
