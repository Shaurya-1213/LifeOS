import { RoutineRepository } from '../repositories/RoutineRepository';
import { TaskRepository } from '../repositories/TaskRepository';
import { EventRepository } from '../repositories/EventRepository';
import { BirthdayRepository } from '../repositories/BirthdayRepository';
import { TaskStatus } from '../../../shared/constants/enums';

export class ProductivityAnalyticsService {
  constructor(
    private routineRepo: RoutineRepository,
    private taskRepo: TaskRepository,
    private eventRepo: EventRepository,
    private birthdayRepo: BirthdayRepository
  ) {}

  async getDashboardSummary(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    // Tasks
    const todaysTasks = await this.taskRepo.findAll({
      userId,
      $or: [
        { dueDate: { $gte: today, $lt: tomorrow } },
        { dueDate: { $exists: false } }
      ]
    });
    const completedTasks = todaysTasks.filter(t => t.status === TaskStatus.COMPLETED);
    const taskCompletionPercentage = todaysTasks.length > 0 
      ? Math.round((completedTasks.length / todaysTasks.length) * 100) 
      : 0;

    // Routine
    const todaysRoutine = await this.routineRepo.findAll({ userId });
    const completedRoutine = todaysRoutine.filter(r => r.isCompleted);
    const routineCompletionPercentage = todaysRoutine.length > 0
      ? Math.round((completedRoutine.length / todaysRoutine.length) * 100)
      : 0;

    // Events
    const upcomingEvents = await this.eventRepo.findAll({
      userId,
      startDate: { $gte: today, $lt: nextWeek }
    });

    // Birthdays
    // Get all birthdays and filter for upcoming within next 30 days
    const allBirthdays = await this.birthdayRepo.findAll({ userId });
    const currentMonth = today.getMonth();
    const currentDay = today.getDate();
    
    const upcomingBirthdays = allBirthdays.filter(b => {
      const bMonth = new Date(b.dateOfBirth).getMonth();
      const bDay = new Date(b.dateOfBirth).getDate();
      if (bMonth === currentMonth && bDay >= currentDay) return true;
      if (bMonth === (currentMonth + 1) % 12) return true; // Next month roughly
      return false;
    }).slice(0, 5); // Limit to top 5

    return {
      todaysTasks,
      todaysRoutine,
      upcomingEvents,
      upcomingBirthdays,
      completionPercentage: Math.round((taskCompletionPercentage + routineCompletionPercentage) / (todaysTasks.length > 0 && todaysRoutine.length > 0 ? 2 : 1))
    };
  }
}

export const productivityAnalyticsService = new ProductivityAnalyticsService(
  new RoutineRepository(),
  new TaskRepository(),
  new EventRepository(),
  new BirthdayRepository()
);
