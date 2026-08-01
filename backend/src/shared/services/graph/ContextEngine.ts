import { GraphNodeModel } from '../../../modules/graph/models/GraphNode';
import { GraphEdgeModel } from '../../../modules/graph/models/GraphEdge';
import { GraphQuery } from '../../interfaces/graph/Graph';

export class ContextEngine {
  async getContext(userId: string, query: GraphQuery): Promise<any> {
    // 1. Fetch origin node
    const origin = await GraphNodeModel.findOne({ userId, entityId: query.originEntityId }).lean();
    if (!origin) return null;

    // 2. Traversal
    const edges = await GraphEdgeModel.find({ 
      userId, 
      $or: [{ source: query.originEntityId }, { target: query.originEntityId }],
      isActive: true
    }).lean();

    const connectedEntityIds = edges.map(e => e.source === query.originEntityId ? e.target : e.source);

    // 3. Hydration
    let connectedNodes: any[] = [];
    if (query.hydrate) {
       connectedNodes = await GraphNodeModel.find({ userId, entityId: { $in: connectedEntityIds } }).lean();
    } else {
       connectedNodes = connectedEntityIds.map(id => ({ entityId: id })); // Lightweight stub
    }

    return {
      origin,
      edges,
      connectedNodes
    };
  }
}
