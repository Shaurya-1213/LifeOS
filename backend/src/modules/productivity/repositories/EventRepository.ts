import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { IEvent, Event } from '../models/Event';

export class EventRepository extends BaseRepository<IEvent> {
  constructor() {
    super(Event);
  }
}
