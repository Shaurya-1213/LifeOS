import { HighlightRange } from '../../interfaces/Search';

export class HighlightService {
  static extractHighlights(text: string, query: string): HighlightRange[] {
    if (!text || !query) return [];
    
    const highlights: HighlightRange[] = [];
    const normalizedText = text.toLowerCase();
    const normalizedQuery = query.toLowerCase();
    
    let startIndex = 0;
    while ((startIndex = normalizedText.indexOf(normalizedQuery, startIndex)) !== -1) {
      highlights.push({
        start: startIndex,
        end: startIndex + query.length,
        field: 'searchText',
        matchedText: text.substring(startIndex, startIndex + query.length)
      });
      startIndex += query.length;
    }
    
    return highlights;
  }
}
