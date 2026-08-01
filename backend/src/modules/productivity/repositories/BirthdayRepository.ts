import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { IBirthday, Birthday } from '../models/Birthday';

export class BirthdayRepository extends BaseRepository<IBirthday> {
  constructor() {
    super(Birthday);
  }
}
