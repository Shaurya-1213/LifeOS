export interface DomainAffinity {
  domain: string;
  score: number;
}

export type WidgetIdentifier =
  | 'notifications'
  | 'sync'
  | 'quickActions'
  | 'timeline'
  | 'intelligence'
  | 'finance'
  | 'travel'
  | 'vehicle'
  | 'personal'
  | 'memories'
  | 'automations';

// Critical widgets that MUST always remain at the top in deterministic order
const CRITICAL_WIDGETS: WidgetIdentifier[] = ['notifications', 'sync', 'quickActions'];

// Default domain widgets order
const DEFAULT_DOMAIN_WIDGETS: WidgetIdentifier[] = [
  'timeline',
  'intelligence',
  'finance',
  'automations',
  'travel',
  'vehicle',
  'personal',
  'memories'
];

export function getPersonalizedWidgetOrder(affinities?: DomainAffinity[]): WidgetIdentifier[] {
  if (!affinities || affinities.length === 0) {
    return [...CRITICAL_WIDGETS, ...DEFAULT_DOMAIN_WIDGETS];
  }

  // Create domain score map
  const scoreMap = new Map<string, number>();
  for (const aff of affinities) {
    scoreMap.set(aff.domain.toLowerCase(), aff.score);
  }

  // Sort domain widgets based on affinity score
  const sortedDomainWidgets = [...DEFAULT_DOMAIN_WIDGETS].sort((a, b) => {
    const scoreA = scoreMap.get(a.toLowerCase()) || 0;
    const scoreB = scoreMap.get(b.toLowerCase()) || 0;
    return scoreB - scoreA;
  });

  return [...CRITICAL_WIDGETS, ...sortedDomainWidgets];
}
