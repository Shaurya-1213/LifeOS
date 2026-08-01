import { BaseService } from '../../../shared/services/BaseService';
import { IBirthday } from '../models/Birthday';
import { BirthdayRepository } from '../repositories/BirthdayRepository';

export class BirthdayService extends BaseService<IBirthday> {
  constructor(protected readonly repository: BirthdayRepository) {
    super(repository);
  }
}

export const birthdayService = new BirthdayService(new BirthdayRepository());
