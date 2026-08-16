export type SearchResultLayout = 'list' | 'compact' | 'cards' | 'grid' | 'timeline';

export interface FilterOption {
  id: string;
  label: string;
  value: string;
  icon?: string;
  count?: number;
}

export interface FilterState {
  tags?: string[];
  date?: { start: Date; end: Date };
  location?: string;
  priority?: string[];
  status?: string[];
  rating?: number;
}
