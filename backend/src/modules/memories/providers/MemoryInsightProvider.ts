import { IInsightProvider } from '../../../shared/interfaces/intelligence/Providers';
import { IInsight, InsightType, InsightCategory, InsightSeverity } from '../../../shared/interfaces/intelligence/Insight';
import { Memory } from '../models/Memory';

export class MemoryInsightProvider implements IInsightProvider {
  domain = 'Memories';

  async generateInsights(workspaceId: string): Promise<IInsight[]> {
    const insights: IInsight[] = [];
    try {
      const filter: any = { isDeleted: false, isArchived: { $ne: true } };
      if (workspaceId && workspaceId !== 'default') {
        filter.workspaceId = workspaceId;
      } else {
        filter.workspaceId = { $in: ['default', null, undefined] };
      }

      const memories = await Memory.find(filter).lean();

      const tagClusters: Record<string, any[]> = {};
      memories.forEach((m: any) => {
        if (m.tags && Array.isArray(m.tags)) {
          m.tags.forEach((tag: string) => {
            const key = tag.toLowerCase().trim();
            if (key) {
              tagClusters[key] = tagClusters[key] || [];
              tagClusters[key].push(m);
            }
          });
        }
      });

      for (const [tag, items] of Object.entries(tagClusters)) {
        if (items.length >= 3) {
          insights.push({
            id: `ins-memory-cluster-${tag}`,
            sourceDomain: 'Memories',
            type: InsightType.OBSERVATION,
            category: InsightCategory.MEMORIES,
            severity: InsightSeverity.LOW,
            priority: 2,
            title: `Create an Album for "${tag}"`,
            description: `You have ${items.length} memories tagged with "${tag}". Consider grouping them into a dedicated album.`,
            explanation: `Why: LifeOS detected ${items.length} unorganized memories sharing the tag #${tag}.`,
            action: 'Create Album',
            status: 'ACTIVE',
            importance: 0.65,
            confidence: 0.85,
            createdAt: new Date(),
            relatedEntities: items.slice(0, 3).map((item: any) => ({
              entityId: item._id.toString(),
              entityType: 'Memory'
            })),
            navigationMetadata: {
              stack: 'Memories',
              screen: 'MemoryTimeline',
              params: { entityType: 'Memory', entityId: items[0]._id.toString() }
            }
          });
        }
      }
    } catch (e) {
      console.error('[MemoryInsightProvider] Error generating insights:', e);
    }
    return insights;
  }

  async health(): Promise<boolean> {
    return true;
  }
}
