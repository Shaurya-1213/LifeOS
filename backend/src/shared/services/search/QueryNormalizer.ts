export class QueryNormalizer {
  static normalize(query: string): string {
    if (!query) return '';
    return query
      .normalize('NFD') // Normalize unicode
      .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
      .toLowerCase() // Case insensitive
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim();
  }
}
