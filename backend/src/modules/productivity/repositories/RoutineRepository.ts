import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { IRoutine, Routine } from '../models/Routine';

export class RoutineRepository extends BaseRepository<IRoutine> {
  constructor() {
    super(Routine);
  }
}
