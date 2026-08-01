import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { Memory, IMemory } from '../models/Memory';
import { Album, IAlbum } from '../models/Album';
import { Journal, IJournal } from '../models/Journal';
import { Achievement, IAchievement } from '../models/Achievement';
import { Quote, IQuote } from '../models/Quote';
import { Reflection, IReflection } from '../models/Reflection';

export class MemoryRepository extends BaseRepository<IMemory> {
  constructor() {
    super(Memory);
  }
}

export class AlbumRepository extends BaseRepository<IAlbum> {
  constructor() {
    super(Album);
  }
}

export class JournalRepository extends BaseRepository<IJournal> {
  constructor() {
    super(Journal);
  }
}

export class AchievementRepository extends BaseRepository<IAchievement> {
  constructor() {
    super(Achievement);
  }
}

export class QuoteRepository extends BaseRepository<IQuote> {
  constructor() {
    super(Quote);
  }
}

export class ReflectionRepository extends BaseRepository<IReflection> {
  constructor() {
    super(Reflection);
  }
}
