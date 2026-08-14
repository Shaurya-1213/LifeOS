export interface DomainAffinity {
  domain: string;
  score: number; // 0.0 to 1.0
  lastUpdated: Date;
}
