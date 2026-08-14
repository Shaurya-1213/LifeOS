import { GraphNodeModel } from '../../../modules/graph/models/GraphNode';
import { GraphEdgeModel } from '../../../modules/graph/models/GraphEdge';
import { IInsight, InsightType, InsightCategory, InsightSeverity } from '../../interfaces/intelligence';

export class CrossDomainInsightService {
  public async generateInsights(workspaceId: string): Promise<IInsight[]> {
    const insights: IInsight[] = [];

    try {
      // Find highly connected nodes across different domains (e.g. Travel and Memory)
      // This uses the Knowledge Graph instead of direct MongoDB joins across domain collections.
      
      const nodeConnections = await GraphEdgeModel.aggregate([
        { $match: { userId: workspaceId, isActive: true } },
        { $group: { _id: "$source", connectionCount: { $sum: 1 }, types: { $addToSet: "$relationshipType" } } },
        { $match: { connectionCount: { $gt: 5 } } }
      ]);

      const nodeIds = nodeConnections.map(nc => nc._id);
      const nodes = await GraphNodeModel.find({ entityId: { $in: nodeIds } });
      const nodeMap = new Map(nodes.map(n => [n.entityId, n]));

      for (const nodeConn of nodeConnections) {
        const node = nodeMap.get(nodeConn._id);
        if (node) {
          insights.push({
            id: `cd-insight-${node.entityId}`,
            sourceDomain: 'system',
            type: InsightType.OBSERVATION,
            category: InsightCategory.SYSTEM,
            severity: InsightSeverity.INFO,
            title: `Highly Connected Entity: ${(node as any).name || node.entityId}`,
            description: `The entity "${(node as any).name || node.entityId}" is a central hub in your knowledge graph with ${nodeConn.connectionCount} active connections across multiple domains.`,
            importance: 0.8,
            confidence: 0.9,
            createdAt: new Date(),
            relatedEntities: [{ entityId: node.entityId, entityType: (node as any).domain || "system" }],
          });
        }
      }
    } catch (error) {
      console.error('[CrossDomainInsightService] Failed to generate cross-domain insights', error);
    }

    return insights;
  }
}
