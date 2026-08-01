import { BaseService } from '../../../shared/services/BaseService';
import {
  GenreRepository,
  PlatformRepository,
  MediaItemRepository
} from '../repositories/entertainment.repository';
import { IGenre } from '../models/Genre';
import { IPlatform } from '../models/Platform';
import { IMediaItem } from '../models/MediaItem';
import { ITimelineProvider, ITimelineEvent, TimelineAggregationService } from '../../../shared/services/TimelineAggregationService';
import { MediaType, MediaStatus } from '../../../shared/constants/EntertainmentEnums';

export class GenreService extends BaseService<IGenre> {
  constructor(protected readonly repo: GenreRepository) {
    super(repo);
  }
}

export class PlatformService extends BaseService<IPlatform> {
  constructor(protected readonly repo: PlatformRepository) {
    super(repo);
  }
}

export class MediaItemService extends BaseService<IMediaItem> {
  constructor(protected readonly repo: MediaItemRepository) {
    super(repo);
  }
}

// --- Timeline Provider ---
export class EntertainmentTimelineProvider implements ITimelineProvider {
  constructor(private mediaRepo: MediaItemRepository) {}

  async getEvents(userId: string, startDate?: Date, endDate?: Date): Promise<ITimelineEvent[]> {
    const filter = { createdBy: userId, isDeleted: false };
    const items = await this.mediaRepo.findAll(filter);
    const events: ITimelineEvent[] = [];

    items.forEach(m => {
      // Added
      events.push({
        id: `media_add_${m._id}`,
        type: 'Entertainment',
        title: `Added to Library: ${m.title}`,
        date: m.createdAt,
        imageUrl: m.coverImage,
        meta: { action: 'Media Added' }
      });

      // Started
      if (m.startedDate) {
        events.push({
          id: `media_start_${m._id}`,
          type: 'Entertainment',
          title: `Started ${m.mediaType}: ${m.title}`,
          date: m.startedDate,
          meta: { action: 'Started' }
        });
      }

      // Completed
      if (m.completedDate && m.status === MediaStatus.Completed) {
        events.push({
          id: `media_comp_${m._id}`,
          type: 'Entertainment',
          title: `Completed ${m.mediaType}: ${m.title}`,
          date: m.completedDate,
          meta: { action: 'Completed' }
        });
      }

      // Rated
      if (m.personalReview?.rating) {
        events.push({
          id: `media_rate_${m._id}`,
          type: 'Entertainment',
          title: `Rated ${m.title} ${m.personalReview.rating}/10`,
          date: m.updatedAt,
          meta: { action: 'Rated' }
        });
      }
    });

    return events.filter(e => {
      if (startDate && e.date < startDate) return false;
      if (endDate && e.date > endDate) return false;
      return true;
    });
  }
}

// --- Analytics Service ---
export class EntertainmentAnalyticsService {
  constructor(private mediaRepo: MediaItemRepository) {}

  async getAnalytics(userId: string) {
    const filter = { createdBy: userId, isDeleted: false };
    const items = await this.mediaRepo.findAll(filter);

    let movies = 0, anime = 0, music = 0, series = 0, books = 0, games = 0;
    let completed = 0, planned = 0;
    let totalRating = 0, ratedCount = 0;
    let totalDuration = 0;

    items.forEach(m => {
      if (m.mediaType === MediaType.Movie) movies++;
      if (m.mediaType === MediaType.Anime) anime++;
      if (m.mediaType === MediaType.Music) music++;
      if (m.mediaType === MediaType.Series) series++;
      if (m.mediaType === MediaType.Book) books++;
      if (m.mediaType === MediaType.Game) games++;

      if (m.status === MediaStatus.Completed) completed++;
      if (m.status === MediaStatus.Planned) planned++;

      if (m.personalReview?.rating) {
        totalRating += m.personalReview.rating;
        ratedCount++;
      }

      if (m.duration) {
        totalDuration += m.duration; // assume hours
      }
    });

    return {
      movies,
      anime,
      music,
      series,
      books,
      games,
      genreDistribution: [], // mock
      platformDistribution: [], // mock
      averagePersonalRating: ratedCount > 0 ? (totalRating / ratedCount) : 0,
      completed,
      planned,
      monthlyActivity: [], // mock
      totalHours: totalDuration,
      yearlyConsumption: 0, // mock
      favoriteGenre: 'Unknown', // mock
      mostUsedPlatform: 'Unknown' // mock
    };
  }
}

// --- Dashboard Service ---
export class EntertainmentDashboardService {
  constructor(
    private mediaRepo: MediaItemRepository,
    private timelineService: TimelineAggregationService,
    private analyticsService: EntertainmentAnalyticsService
  ) {}

  async getDashboardSummary(userId: string) {
    const filter = { createdBy: userId, isDeleted: false };
    const items = await this.mediaRepo.findAll(filter);

    const continueWatching = items.filter(m => m.status === MediaStatus.Watching);
    const continueReading = items.filter(m => m.status === MediaStatus.Reading);
    const continueListening = items.filter(m => m.status === MediaStatus.Listening);
    const favorites = items.filter(m => m.favorite);
    const recentlyAdded = [...items].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, 10);
    const completed = items.filter(m => m.status === MediaStatus.Completed).slice(0, 5);

    const timelinePreview = await this.timelineService.getTimeline(userId).then(t => t.slice(0, 10));
    const statistics = await this.analyticsService.getAnalytics(userId);

    return {
      continueWatching,
      continueReading,
      continueListening,
      favorites,
      recentlyAdded,
      completed,
      statistics,
      timelinePreview
    };
  }
}
