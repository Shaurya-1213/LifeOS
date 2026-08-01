import { BaseService } from '../../../shared/services/BaseService';
import { ITask } from '../models/Task';
import { TaskRepository } from '../repositories/TaskRepository';

export class TaskService extends BaseService<ITask> {
  constructor(protected readonly repository: TaskRepository) {
    super(repository);
  }
}

export const taskService = new TaskService(new TaskRepository());
