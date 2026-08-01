import { BaseRepository } from '../../../shared/repositories/BaseRepository';
import { ITask, Task } from '../models/Task';

export class TaskRepository extends BaseRepository<ITask> {
  constructor() {
    super(Task);
  }
}
