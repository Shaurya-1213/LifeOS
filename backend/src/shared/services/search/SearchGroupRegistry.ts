export class SearchGroupRegistry {
  private static groups: string[] = [
    'People', 'Finance', 'Travel', 'Vehicle', 'Documents',
    'Business', 'Entertainment', 'Food', 'Memories', 'Tasks', 'Events', 'Intelligence'
  ];

  static getGroups(): string[] {
    return this.groups;
  }

  static getGroupForType(entityType: string): string {
    const map: Record<string, string> = {
      'Transaction': 'Finance',
      'Budget': 'Finance',
      'Person': 'People',
      'Task': 'Tasks',
      'Trip': 'Travel',
      'Vehicle': 'Vehicle',
      'Document': 'Documents',
      'Business': 'Business',
      'MediaItem': 'Entertainment',
      'Food': 'Food',
      'Memory': 'Memories',
      'Insight': 'Intelligence',
      'Recommendation': 'Intelligence'
    };
    return map[entityType] || 'Other';
  }
}
