import { IInsightProvider } from '../../../shared/interfaces/intelligence/Providers';
import { IInsight, InsightType, InsightCategory, InsightSeverity } from '../../../shared/interfaces/intelligence/Insight';
import { Person } from '../models/Person';

export class PersonalInsightProvider implements IInsightProvider {
  domain = 'Personal';

  async generateInsights(workspaceId: string): Promise<IInsight[]> {
    const insights: IInsight[] = [];
    try {
      const filter: any = { isDeleted: false, isArchived: { $ne: true } };
      if (workspaceId && workspaceId !== 'default') {
        filter.workspaceId = workspaceId;
      } else {
        filter.workspaceId = { $in: ['default', null, undefined] };
      }

      const people = await Person.find(filter).lean();
      const now = new Date();
      const currentMonth = now.getMonth();
      const currentDay = now.getDate();

      for (const p of people) {
        if (p.dateOfBirth) {
          const dob = new Date(p.dateOfBirth);
          const birthMonth = dob.getMonth();
          const birthDay = dob.getDate();

          let diffDays = 0;
          if (birthMonth === currentMonth && birthDay >= currentDay && birthDay <= currentDay + 7) {
            diffDays = birthDay - currentDay;
          }

          if (diffDays >= 0 && diffDays <= 7 && (birthMonth === currentMonth)) {
            const timeDesc = diffDays === 0 ? 'today' : `in ${diffDays} day${diffDays > 1 ? 's' : ''}`;
            insights.push({
              id: `ins-personal-birthday-${p._id}`,
              sourceDomain: 'Personal',
              type: InsightType.MILESTONE,
              category: InsightCategory.PERSONAL,
              severity: InsightSeverity.HIGH,
              priority: 4,
              title: `${p.firstName}'s Birthday is ${timeDesc}`,
              description: `Celebrate with ${p.firstName} ${p.lastName} (${p.relationship || 'Contact'}) on ${dob.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}.`,
              explanation: `Why: LifeOS tracked ${p.firstName}'s date of birth in your personal directory.`,
              action: 'View Contact',
              status: 'ACTIVE',
              importance: 0.8,
              confidence: 0.95,
              createdAt: new Date(),
              relatedEntities: [{ entityId: p._id.toString(), entityType: 'Person' }],
              navigationMetadata: {
                stack: 'Personal',
                screen: 'PersonDetails',
                params: { id: p._id.toString(), entityType: 'Person', entityId: p._id.toString() }
              }
            });
          }
        }
      }
    } catch (e) {
      console.error('[PersonalInsightProvider] Error generating insights:', e);
    }
    return insights;
  }

  async health(): Promise<boolean> {
    return true;
  }
}
