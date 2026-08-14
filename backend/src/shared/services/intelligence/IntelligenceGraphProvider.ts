import { GraphNodeModel } from '../../../modules/graph/models/GraphNode';
import { GraphEdgeModel } from '../../../modules/graph/models/GraphEdge';
import { IGraphProvider } from '../../interfaces/graph/Graph';

import { InsightModel } from '../../../modules/intelligence/models/Insight';
import { RecommendationModel } from '../../../modules/intelligence/models/Recommendation';

export class IntelligenceGraphProvider implements IGraphProvider {
  domain = 'intelligence';

  async publishNodes(workspaceId: string): Promise<any[]> {
    const nodes: any[] = [];
    
    const insights = await InsightModel.find({ workspaceId, isDismissed: false }).lean();
    for (const insight of insights) {
      nodes.push({
        entityId: `insight-${insight._id}`,
        domain: this.domain,
        name: insight.title,
        type: 'Insight',
        attributes: {
          severity: insight.severity,
          category: insight.category
        }
      });
    }

    const recs = await RecommendationModel.find({ workspaceId, isDismissed: false }).lean();
    for (const rec of recs) {
      nodes.push({
        entityId: `rec-${rec._id}`,
        domain: this.domain,
        name: rec.title,
        type: 'Recommendation',
        attributes: {
          priority: rec.priority,
          action: rec.action
        }
      });
    }

    return nodes;
  }

  async health() { return true; }
  async refresh() { return; }

  async publishEdges(workspaceId: string): Promise<any[]> {
    const edges: any[] = [];

    const insights = await InsightModel.find({ workspaceId, isDismissed: false }).lean();
    for (const insight of insights) {
      for (const related of insight.relatedEntities || []) {
        edges.push({
          source: `insight-${insight._id}`,
          target: related.entityId,
          relationshipType: 'DERIVED_FROM',
          weight: insight.confidence
        });
      }
    }

    const recs = await RecommendationModel.find({ workspaceId, isDismissed: false }).lean();
    for (const rec of recs) {
      for (const related of rec.relatedEntities || []) {
        edges.push({
          source: `rec-${rec._id}`,
          target: related.entityId,
          relationshipType: 'APPLIES_TO',
          weight: rec.confidence
        });
      }
    }

    return edges;
  }
}
