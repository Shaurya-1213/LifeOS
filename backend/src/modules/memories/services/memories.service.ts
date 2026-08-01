import { BaseService } from '../../../shared/services/BaseService';
import { 
  MemoryRepository, 
  AlbumRepository, 
  JournalRepository, 
  AchievementRepository, 
  QuoteRepository, 
  ReflectionRepository 
} from '../repositories/memories.repository';
import { IMemory } from '../models/Memory';
import { IAlbum } from '../models/Album';
import { IJournal } from '../models/Journal';
import { IAchievement } from '../models/Achievement';
import { IQuote } from '../models/Quote';
import { IReflection } from '../models/Reflection';
import { ITimelineProvider, ITimelineEvent, TimelineAggregationService } from '../../../shared/services/TimelineAggregationService';
import mongoose from 'mongoose';

export class MemoryService extends BaseService<IMemory> {
  constructor(protected readonly repo: MemoryRepository) {
    super(repo);
  }
}

export class AlbumService extends BaseService<IAlbum> {
  constructor(protected readonly repo: AlbumRepository) {
    super(repo);
  }
}

export class JournalService extends BaseService<IJournal> {
  constructor(protected readonly repo: JournalRepository) {
    super(repo);
  }
}

export class AchievementService extends BaseService<IAchievement> {
  constructor(protected readonly repo: AchievementRepository) {
    super(repo);
  }
}

export class QuoteService extends BaseService<IQuote> {
  constructor(protected readonly repo: QuoteRepository) {
    super(repo);
  }
}

export class ReflectionService extends BaseService<IReflection> {
  constructor(protected readonly repo: ReflectionRepository) {
    super(repo);
  }
}

// --- Timeline Providers ---

export class MemoryTimelineProvider implements ITimelineProvider {
  constructor(private repo: MemoryRepository) {}

  async getEvents(userId: string, startDate?: Date, endDate?: Date): Promise<ITimelineEvent[]> {
    const filter: any = { createdBy: userId, isDeleted: false };
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = startDate;
      if (endDate) filter.date.$lte = endDate;
    }
    const memories = await this.repo.findAll(filter);
    return memories.map(m => ({
      id: m._id.toString(),
      type: 'Memory',
      title: m.title,
      date: m.date,
      description: m.description,
      imageUrl: m.attachments?.[0],
      meta: { tags: m.tags, mood: m.mood }
    }));
  }
}

export class JournalTimelineProvider implements ITimelineProvider {
  constructor(private repo: JournalRepository) {}

  async getEvents(userId: string, startDate?: Date, endDate?: Date): Promise<ITimelineEvent[]> {
    const filter: any = { createdBy: userId, isDeleted: false };
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = startDate;
      if (endDate) filter.date.$lte = endDate;
    }
    const journals = await this.repo.findAll(filter);
    return journals.map(j => ({
      id: j._id.toString(),
      type: 'Journal',
      title: j.title,
      date: j.date,
      description: j.content.substring(0, 100) + '...',
      meta: { mood: j.mood }
    }));
  }
}

export class AchievementTimelineProvider implements ITimelineProvider {
  constructor(private repo: AchievementRepository) {}

  async getEvents(userId: string, startDate?: Date, endDate?: Date): Promise<ITimelineEvent[]> {
    const filter: any = { createdBy: userId, isDeleted: false };
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = startDate;
      if (endDate) filter.date.$lte = endDate;
    }
    const achievements = await this.repo.findAll(filter);
    return achievements.map(a => ({
      id: a._id.toString(),
      type: 'Achievement',
      title: a.title,
      date: a.date,
      description: a.description,
      imageUrl: a.certificate,
      meta: { category: a.category, importance: a.importance }
    }));
  }
}

// --- Dashboard Service ---

export class MemoryDashboardService {
  constructor(
    private memoryRepo: MemoryRepository,
    private journalRepo: JournalRepository,
    private achievementRepo: AchievementRepository,
    private quoteRepo: QuoteRepository,
    private albumRepo: AlbumRepository,
    private reflectionRepo: ReflectionRepository,
    private timelineService: TimelineAggregationService
  ) {}

  async getDashboardSummary(userId: string) {
    const userFilter = { createdBy: userId, isDeleted: false };

    const [
      recentMemories,
      favoriteQuotes,
      achievements,
      albums,
      recentReflections,
      journals,
      timelinePreview
    ] = await Promise.all([
      // Recent Memories (limit 5)
      this.memoryRepo.findAll(userFilter).then(res => res.sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 5)),
      // Favorite Quotes
      this.quoteRepo.findAll({ ...userFilter, favorite: true }),
      // Achievements
      this.achievementRepo.findAll(userFilter),
      // Albums
      this.albumRepo.findAll(userFilter),
      // Recent Reflections (limit 5)
      this.reflectionRepo.findAll(userFilter).then(res => res.sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 5)),
      // Journals for streak and mood summary
      this.journalRepo.findAll(userFilter),
      // Timeline Preview (limit 10)
      this.timelineService.getTimeline(userId).then(events => events.slice(0, 10))
    ]);

    // Calculate Journal Streak
    let journalStreak = 0;
    const sortedJournals = [...journals].sort((a, b) => b.date.getTime() - a.date.getTime());
    let currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    for (const journal of sortedJournals) {
      const jDate = new Date(journal.date);
      jDate.setHours(0, 0, 0, 0);
      
      const diffTime = Math.abs(currentDate.getTime() - jDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
      
      if (diffDays <= 1) {
        journalStreak++;
        currentDate = jDate;
      } else {
        break;
      }
    }

    // Mood Summary
    const moodSummary = journals.reduce((acc, j) => {
      if (j.mood) {
        acc[j.mood] = (acc[j.mood] || 0) + 1;
      }
      return acc;
    }, {} as Record<string, number>);

    return {
      recentMemories,
      journalStreak,
      moodSummary,
      favoriteQuotes,
      achievements,
      albums,
      recentReflections,
      timelinePreview,
      recentlyConnectedPeople: [] // Simplified for now
    };
  }
}
