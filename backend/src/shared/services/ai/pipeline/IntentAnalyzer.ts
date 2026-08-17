export class IntentAnalyzer {
  static analyze(prompt: string): string[] {
    const lower = prompt.toLowerCase();
    const domains: string[] = [];

    // Search intent (entities, people, documents, companies, foods, media, etc.)
    if (
      lower.includes('find') ||
      lower.includes('search') ||
      lower.includes('look up') ||
      lower.includes('where is') ||
      lower.includes('who is') ||
      lower.includes('document') ||
      lower.includes('company') ||
      lower.includes('project') ||
      lower.includes('food') ||
      lower.includes('movie') ||
      lower.includes('book') ||
      lower.includes('client') ||
      lower.includes('meeting')
    ) {
      domains.push('Search');
    }

    // Timeline intent (recent activity, history, timeline, trips taken, what did I do)
    if (
      lower.includes('timeline') ||
      lower.includes('recent') ||
      lower.includes('history') ||
      lower.includes('what did i do') ||
      lower.includes('yesterday') ||
      lower.includes('last week') ||
      lower.includes('last month') ||
      lower.includes('trips') ||
      lower.includes('activity') ||
      lower.includes('events')
    ) {
      domains.push('Timeline');
    }

    // Insights & Patterns intent
    if (
      lower.includes('insight') ||
      lower.includes('pattern') ||
      lower.includes('analysis') ||
      lower.includes('behavior')
    ) {
      domains.push('Insights');
    }

    // Trends intent
    if (
      lower.includes('trend') ||
      lower.includes('trending') ||
      lower.includes('growth') ||
      lower.includes('change over time')
    ) {
      domains.push('Trends');
    }

    // Recommendations & Daily focus intent
    if (
      lower.includes('recommend') ||
      lower.includes('focus') ||
      lower.includes('what should i') ||
      lower.includes('advice') ||
      lower.includes('suggest') ||
      lower.includes('priority') ||
      lower.includes('priorities')
    ) {
      domains.push('Recommendations');
    }

    // Personalization intent
    if (
      lower.includes('preference') ||
      lower.includes('affinity') ||
      lower.includes('habit') ||
      lower.includes('like') ||
      lower.includes('favorite')
    ) {
      domains.push('Personalization');
    }

    // Security & Audit intent
    if (
      lower.includes('security') ||
      lower.includes('audit') ||
      lower.includes('alert') ||
      lower.includes('permission') ||
      lower.includes('session')
    ) {
      domains.push('Security');
    }

    // Sync & Offline intent
    if (
      lower.includes('sync') ||
      lower.includes('offline') ||
      lower.includes('conflict') ||
      lower.includes('devices')
    ) {
      domains.push('Sync');
    }

    // Automation & Workflow intent
    if (
      lower.includes('automate') ||
      lower.includes('automation') ||
      lower.includes('workflow') ||
      lower.includes('rule') ||
      lower.includes('trigger')
    ) {
      domains.push('Automation');
    }

    // Default to Search if no explicit domain matched
    if (domains.length === 0) {
      domains.push('Search');
    }

    return domains;
  }
}
