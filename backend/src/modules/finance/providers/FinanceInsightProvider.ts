import { IInsightProvider } from '../../../shared/interfaces/intelligence/Providers';
import { IInsight, InsightType, InsightCategory, InsightSeverity } from '../../../shared/interfaces/intelligence/Insight';
import { Payment } from '../models/Payment';

export class FinanceInsightProvider implements IInsightProvider {
  domain = 'Finance';

  async generateInsights(workspaceId: string): Promise<IInsight[]> {
    const insights: IInsight[] = [];
    try {
      const filter: any = { isDeleted: false, isArchived: { $ne: true } };
      if (workspaceId && workspaceId !== 'default') {
        filter.workspaceId = workspaceId;
      } else {
        filter.workspaceId = { $in: ['default', null, undefined] };
      }

      const payments = await Payment.find(filter).sort({ date: -1 }).lean();

      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const recentPayments = payments.filter((p: any) => new Date(p.date) >= thirtyDaysAgo);
      if (recentPayments.length >= 3) {
        const categoryTotals: Record<string, number> = {};
        let totalSpend = 0;

        recentPayments.forEach((p: any) => {
          categoryTotals[p.category] = (categoryTotals[p.category] || 0) + (p.amount || 0);
          totalSpend += (p.amount || 0);
        });

        const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
        if (topCategory && totalSpend > 0 && (topCategory[1] / totalSpend) > 0.4) {
          const percentage = Math.round((topCategory[1] / totalSpend) * 100);
          insights.push({
            id: `ins-finance-category-${topCategory[0].toLowerCase()}`,
            sourceDomain: 'Finance',
            type: InsightType.OBSERVATION,
            category: InsightCategory.FINANCIAL,
            severity: InsightSeverity.MEDIUM,
            priority: 3,
            title: `High Spending in ${topCategory[0]}`,
            description: `${topCategory[0]} accounts for ${percentage}% of your expenses over the last 30 days ($${topCategory[1].toFixed(2)}).`,
            explanation: `Why: Over the last 30 days, $${topCategory[1].toFixed(2)} was spent on ${topCategory[0]} out of $${totalSpend.toFixed(2)} total recorded spending.`,
            action: 'Review Spending',
            status: 'ACTIVE',
            importance: 0.7,
            confidence: 0.88,
            createdAt: new Date(),
            relatedEntities: [],
            navigationMetadata: {
              stack: 'Finance',
              screen: 'FinanceDashboard',
              params: { entityType: 'Finance', entityId: 'finance' }
            }
          });
        }
      }
    } catch (e) {
      console.error('[FinanceInsightProvider] Error generating insights:', e);
    }
    return insights;
  }

  async health(): Promise<boolean> {
    return true;
  }
}
