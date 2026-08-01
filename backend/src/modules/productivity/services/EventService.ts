import { BaseService } from '../../../shared/services/BaseService';
import { IEvent } from '../models/Event';
import { EventRepository } from '../repositories/EventRepository';

export class EventService extends BaseService<IEvent> {
  constructor(protected readonly repository: EventRepository) {
    super(repository);
  }
}

export const eventService = new EventService(new EventRepository());
