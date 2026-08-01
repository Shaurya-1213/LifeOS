import { PreviewSegment } from '../../interfaces/Search';

export class PreviewGenerator {
  static generate(text: string, query: string, contextLength: number = 50): PreviewSegment | undefined {
    if (!text || !query) return undefined;
    
    const normalizedText = text.toLowerCase();
    const normalizedQuery = query.toLowerCase();
    const matchIndex = normalizedText.indexOf(normalizedQuery);
    
    if (matchIndex === -1) return undefined;
    
    const start = Math.max(0, matchIndex - contextLength);
    const end = Math.min(text.length, matchIndex + query.length + contextLength);
    
    let before = text.substring(start, matchIndex);
    let match = text.substring(matchIndex, matchIndex + query.length);
    let after = text.substring(matchIndex + query.length, end);
    
    if (start > 0) before = '...' + before;
    if (end < text.length) after = after + '...';
    
    return { before, match, after };
  }
}
