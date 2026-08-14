import { EntityRegistry } from '../EntityRegistry';
import { GlobalSearchResponse, SearchOptions, SearchResult, SearchSuggestion, SearchGroup } from '../../interfaces/Search';
import { QueryNormalizer } from './QueryNormalizer';
import { DefaultRankingStrategy } from './RankingStrategy';
import { SearchGroupRegistry } from './SearchGroupRegistry';
import { HighlightService } from './HighlightService';
import { PreviewGenerator } from './PreviewGenerator';
import { EventBus } from '../EventBus';
import { PromisePool } from '../../utils/PromisePool';

export class GlobalSearchService {
  private rankingStrategy = new DefaultRankingStrategy();

  async execute(rawQuery: string, options: SearchOptions = {}): Promise<GlobalSearchResponse> {
    const startTime = performance.now();
    const query = QueryNormalizer.normalize(rawQuery);
    
    EventBus.getInstance().publish('Search:SearchStarted', { query, timestamp: new Date() });
    
    // 1. Get Providers
    const providers = EntityRegistry.getInstance().getSearchProviders();

    // 2. Execute Concurrently
    const resultsSettled = await PromisePool.mapSettled(
      providers,
      async (provider) => provider.search(query, options),
      { concurrency: 5 }
    );

    let resultsArrays: SearchResult[][] = [];
    for (const result of resultsSettled) {
      if (result.status === 'fulfilled') {
        resultsArrays.push(result.value);
      } else {
        console.error('Provider search error', result.reason);
      }
    }

    // 3. Merge & Deduplicate
    let mergedResults = this.mergeAndDeduplicate(resultsArrays);

    // 4. Filter
    mergedResults = this.filter(mergedResults, options);

    // 5. Rank
    let rankedResults = this.rankingStrategy.rank(mergedResults, query);

    // 5.5 Highlights & Previews
    rankedResults = rankedResults.map(res => {
      res.highlights = HighlightService.extractHighlights(res.metadata.searchText || '', query);
      res.previewSegment = PreviewGenerator.generate(res.metadata.searchText || '', query);
      return res;
    });

    // Pagination
    const offset = options.offset || 0;
    const limit = options.limit || 50;
    const totalResults = rankedResults.length;
    rankedResults = rankedResults.slice(offset, offset + limit);

    // 6. Group
    const groups = this.group(rankedResults);

    // 7. Suggestions
    const suggestions = await this.generateSuggestions(query, rankedResults);

    const executionTime = performance.now() - startTime;

    EventBus.getInstance().publish('Search:SearchCompleted', {
      query,
      executionTime,
      totalResults,
      timestamp: new Date()
    });

    return {
      query: rawQuery,
      normalizedQuery: query,
      executionTime,
      totalResults,
      topResults: rankedResults.slice(0, 5),
      groups,
      suggestions,
      filters: options.filters || [],
      metadata: {
        providerCount: providers.length
      }
    };
  }

  private mergeAndDeduplicate(arrays: SearchResult[][]): SearchResult[] {
    const merged = arrays.flat();
    const seen = new Set<string>();
    return merged.filter(item => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  }

  private filter(results: SearchResult[], options: SearchOptions): SearchResult[] {
    return results.filter(res => {
      if (options.favoritesOnly && !res.metadata?.favorite) return false;
      if (options.entityTypes && options.entityTypes.length > 0 && !options.entityTypes.includes(res.type)) return false;
      // Implement tags, place, person, owner, category, status later
      return true;
    });
  }

  private group(results: SearchResult[]): SearchGroup[] {
    const groupMap = new Map<string, SearchResult[]>();

    results.forEach(res => {
      const gName = SearchGroupRegistry.getGroupForType(res.type);
      if (!groupMap.has(gName)) groupMap.set(gName, []);
      groupMap.get(gName)!.push(res);
    });

    const groups: SearchGroup[] = [];
    groupMap.forEach((res, name) => groups.push({ name, results: res }));
    return groups;
  }

  private async generateSuggestions(query: string, topResults: SearchResult[]): Promise<SearchSuggestion[]> {
    if (!query) return [{ text: 'Recent Searches', type: 'recent' }];
    return topResults.slice(0, 3).map(r => ({
      text: r.metadata.displayTitle,
      type: 'entity'
    }));
  }
}
