export enum MoodEnum {
  Happy = 'Happy',
  Sad = 'Sad',
  Excited = 'Excited',
  Anxious = 'Anxious',
  Calm = 'Calm',
  Angry = 'Angry',
  Nostalgic = 'Nostalgic',
  Grateful = 'Grateful',
  Neutral = 'Neutral'
}

export enum WeatherEnum {
  Sunny = 'Sunny',
  Cloudy = 'Cloudy',
  Rainy = 'Rainy',
  Snowy = 'Snowy',
  Windy = 'Windy',
  Stormy = 'Stormy',
  Foggy = 'Foggy',
  Clear = 'Clear'
}

export interface ILifeEntry {
  _id: string;
  title: string;
  date: string;
  attachments?: string[];
  people?: string[];
  location?: {
    name?: string;
    coordinates?: { latitude: number; longitude: number };
  };
  tags?: string[];
  favorite: boolean;
  mood?: MoodEnum;
  notes?: string;
}

export interface IMemory extends ILifeEntry {
  description?: string;
  weather?: WeatherEnum;
  relatedEvent?: string;
  visibility: 'Public' | 'Private' | 'Family';
  aiMetadata?: {
    summary: string | null;
    keywords: string[] | null;
    emotion: string | null;
    importance: number | null;
  };
  searchText?: string;
}

export interface IAlbum {
  _id: string;
  title: string;
  description?: string;
  coverImage?: string;
  attachments?: string[];
  people?: string[];
  favorite: boolean;
  memoryIds?: string[];
  location?: string;
  startDate?: string;
  endDate?: string;
  tags?: string[];
}

export interface IJournal extends ILifeEntry {
  content: string;
}

export interface IAchievement extends ILifeEntry {
  description?: string;
  category: string;
  importance: number;
  certificate?: string;
  relatedProject?: string;
}

export interface IQuote {
  _id: string;
  text: string;
  author?: string;
  source?: string;
  category?: string;
  favorite: boolean;
  tags?: string[];
  language?: string;
  isOwnQuote: boolean;
}

export interface IReflection extends ILifeEntry {
  content: string;
  relatedMemory?: string;
  relatedAchievement?: string;
  relatedEvent?: string;
  relatedPerson?: string;
}

export interface ITimelineEvent {
  id: string;
  type: string;
  title: string;
  date: string;
  description?: string;
  imageUrl?: string;
  meta?: any;
}

export interface IMemoryDashboard {
  recentMemories: IMemory[];
  journalStreak: number;
  moodSummary: Record<string, number>;
  favoriteQuotes: IQuote[];
  achievements: IAchievement[];
  albums: IAlbum[];
  recentReflections: IReflection[];
  timelinePreview: ITimelineEvent[];
  recentlyConnectedPeople: any[];
}
