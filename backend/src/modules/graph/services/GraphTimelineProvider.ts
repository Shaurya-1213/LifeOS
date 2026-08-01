import { ContextEngine } from '../../../shared/services/graph/ContextEngine';
import { GraphQuery } from '../../../shared/interfaces/graph/Graph';

export class GraphTimelineProvider {
  // Timeline integration point.
  // Instead of querying fixed logs, the timeline requests context traversal.
  
  static async getTimelineContext(userId: string, entityId: string) {
    const engine = new ContextEngine();
    const query: GraphQuery = { originEntityId: entityId, depth: 2, hydrate: true };
    return await engine.getContext(userId, query);
  }
}
