import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { Genre, IGenre } from '../models/Genre';
import { Platform, IPlatform } from '../models/Platform';
import { MediaItem, IMediaItem } from '../models/MediaItem';

export class GenreRepository extends BaseRepository<IGenre> {
  constructor() {
    super(Genre);
  }
}

export class PlatformRepository extends BaseRepository<IPlatform> {
  constructor() {
    super(Platform);
  }
}

export class MediaItemRepository extends BaseRepository<IMediaItem> {
  constructor() {
    super(MediaItem);
  }
}
