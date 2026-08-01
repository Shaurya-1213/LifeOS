export enum MediaType { Music = 'Music', Movie = 'Movie', Anime = 'Anime', Series = 'Series', Book = 'Book', Game = 'Game', Podcast = 'Podcast', Other = 'Other' }
export enum MediaStatus { Planned = 'Planned', Watching = 'Watching', Listening = 'Listening', Reading = 'Reading', Playing = 'Playing', Completed = 'Completed', Dropped = 'Dropped', Paused = 'Paused', OnHold = 'On Hold' }

export interface IGenre { _id: string; name: string; color: string; icon?: string; }
export interface IPlatform { _id: string; name: string; logo?: string; color?: string; type?: string; }
export interface ICreator { name: string; role?: string; website?: string; country?: string; }
export interface IProgress { current: number; total: number; percentage: number; lastUpdated?: string; }
export interface IReview { rating: number; review?: string; favoriteMoment?: string; wouldRecommend?: boolean; rewatch?: boolean; }
export interface IEntertainmentAIMetadata { summary?: string; keywords?: string[]; recommendationScore?: number; mood?: string; relatedMedia?: string[]; moodTags?: string[]; themes?: string[]; similarTitles?: string[]; recommendationReason?: string; }

export interface IMediaItem {
  _id: string;
  title: string;
  mediaType: MediaType;
  genre?: string[];
  status: MediaStatus;
  language?: string;
  releaseYear?: number;
  rating?: number;
  personalReview?: IReview;
  favorite: boolean;
  coverImage?: string;
  attachments?: string[];
  notes?: string;
  startedDate?: string;
  completedDate?: string;
  lastAccessed?: string;
  rewatchCount: number;
  platform?: string[];
  duration?: number;
  creator?: ICreator[];
  studio?: string;
  episodes?: number;
  chapters?: number;
  progress?: IProgress;
  completed: boolean;
  tags?: string[];
  collectionId?: string;
  aiMetadata?: IEntertainmentAIMetadata;
}

export interface IEntertainmentDashboard {
  continueWatching: IMediaItem[];
  continueReading: IMediaItem[];
  continueListening: IMediaItem[];
  favorites: IMediaItem[];
  recentlyAdded: IMediaItem[];
  completed: IMediaItem[];
  statistics: any;
  timelinePreview: any[];
}

export interface IEntertainmentAnalytics {
  movies: number;
  anime: number;
  music: number;
  series: number;
  books: number;
  games: number;
  genreDistribution: any[];
  platformDistribution: any[];
  averagePersonalRating: number;
  completed: number;
  planned: number;
  monthlyActivity: any[];
  totalHours: number;
  yearlyConsumption: number;
  favoriteGenre: string;
  mostUsedPlatform: string;
}
