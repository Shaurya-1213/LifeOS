import { GraphProviderRegistry } from './GraphProviderRegistry';
import { GraphNodeModel } from '../../../modules/graph/models/GraphNode';
import { GraphEdgeModel } from '../../../modules/graph/models/GraphEdge';
import { EventBus } from '../EventBus';

export class KnowledgeGraphEngine {
  async rebuildGraph(userId: string): Promise<void> {
    const registry = GraphProviderRegistry.getInstance();
    const providers = registry.getProviders();

    // 1. Concurrent Execution
    await Promise.all(providers.map(async (provider) => {
      try {
        const nodes = await provider.publishNodes(userId);
        const edges = await provider.publishEdges(userId);

        // 2. Publish Nodes (Upsert deduplication)
        for (const node of nodes) {
          await GraphNodeModel.findOneAndUpdate(
            { userId, entityId: node.entityId },
            { $set: node },
            { upsert: true }
          );
        }

        // 3. Publish Edges (Soft-delete old active edges, create new)
        for (const edge of edges) {
          // Mark obsolete edges inactive
          await GraphEdgeModel.updateMany(
            { userId, source: edge.source, target: edge.target, relationshipType: edge.relationshipType, isActive: true },
            { $set: { isActive: false } }
          );

          await GraphEdgeModel.create({
            userId,
            ...edge,
            isActive: true
          });
        }
      } catch (error) {
        console.error(`Graph provider execution failed`, error);
      }
    }));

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
