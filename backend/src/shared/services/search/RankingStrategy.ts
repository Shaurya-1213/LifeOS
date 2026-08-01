import { SearchResult } from '../../interfaces/Search';

export interface IRankingStrategy {
  rank(results: SearchResult[], query: string): SearchResult[];
}

export class DefaultRankingStrategy implements IRankingStrategy {
  rank(results: SearchResult[], query: string): SearchResult[] {
    const tokens = query.toLowerCase().split(' ').filter(Boolean);

    return results.map(result => {
      let score = 0;
      const metadata = result.metadata;
      if (!metadata) return result;

      const title = metadata.displayTitle.toLowerCase();
      
      // Exact Match
      if (title === query) score += 100;
      
      // Substring Match
      if (title.includes(query)) score += 50;

      // Token Match
      tokens.forEach(token => {
        if (title.includes(token)) score += 10;
        if (metadata.searchText.includes(token)) score += 5;
        if (metadata.keywords.includes(token)) score += 15;
      });

      // Favorite Boost
      if (metadata.favorite) score += 20;

      // Recency Boost (Last 7 days)
      const daysSinceUpdate = (Date.now() - new Date(metadata.lastUpdated).getTime()) / (1000 * 3600 * 24);
      if (daysSinceUpdate < 7) score += (7 - daysSinceUpdate) * 2;

      result.score = score;
      return result;
    }).sort((a, b) => b.score - a.score);
  }
}
