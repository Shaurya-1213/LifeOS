import { GraphProviderRegistry } from './GraphProviderRegistry';
import { GraphNodeModel } from '../../../modules/graph/models/GraphNode';
import { GraphEdgeModel } from '../../../modules/graph/models/GraphEdge';
import { EventBus } from '../EventBus';
import { PromisePool } from '../../utils/PromisePool';

export class KnowledgeGraphEngine {
  async rebuildGraph(userId: string): Promise<void> {
    const registry = GraphProviderRegistry.getInstance();
    const providers = registry.getProviders();

    // 1. Concurrent Execution
    const results = await PromisePool.mapSettled(
      providers,
      async (provider) => {
        const nodes = await provider.publishNodes(userId);
        const edges = await provider.publishEdges(userId);

        // 2. Publish Nodes (Upsert deduplication via bulkWrite)
        if (nodes.length > 0) {
          const nodeBulkOps = nodes.map(node => ({
            updateOne: {
              filter: { userId, entityId: node.entityId },
              update: { $set: node },
              upsert: true
            }
          }));
          await GraphNodeModel.bulkWrite(nodeBulkOps);
        }

        // 3. Publish Edges (Soft-delete old active edges, create new via bulkWrite)
        if (edges.length > 0) {
          const edgeBulkOps: any[] = [];
          for (const edge of edges) {
            edgeBulkOps.push({
              updateMany: {
                filter: { userId, source: edge.source, target: edge.target, relationshipType: edge.relationshipType, isActive: true },
                update: { $set: { isActive: false } }
              }
            });
            edgeBulkOps.push({
              insertOne: {
                document: { userId, ...edge, isActive: true }
              }
            });
          }
          await GraphEdgeModel.bulkWrite(edgeBulkOps);
        }
      },
      { concurrency: 3 }
    );

    for (const result of results) {
      if (result.status === 'rejected') {
        console.error(`[KnowledgeGraphEngine] Graph provider execution failed`, result.reason);
      }
    }

    EventBus.getInstance().publish('Graph:GraphRebuilt', { userId, timestamp: new Date() });
  }

  async getStatistics(userId: string) {
    const activeNodes = await GraphNodeModel.countDocuments({ userId });
    const activeEdges = await GraphEdgeModel.countDocuments({ userId, isActive: true });
    
    return {
      activeNodes,
      activeEdges,
      graphDensity: activeNodes > 1 ? (activeEdges / (activeNodes * (activeNodes - 1))) : 0,
      providerHealth: 'Good' // Stub
    };
  }
}
