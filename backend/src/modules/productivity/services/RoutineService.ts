import { BaseService } from '../../../shared/services/BaseService';
import { IRoutine } from '../models/Routine';
import { RoutineRepository } from '../repositories/RoutineRepository';

export class RoutineService extends BaseService<IRoutine> {
  constructor(protected readonly repository: RoutineRepository) {
    super(repository);
  }
}

export const routineService = new RoutineService(new RoutineRepository());
