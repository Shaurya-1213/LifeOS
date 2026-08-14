import { NotificationProviderRegistry } from '../notifications/NotificationProviderRegistry';
import { NotificationFactory } from '../notifications/NotificationFactory';
import { EventBus } from '../EventBus';
import { Reminder } from '../../interfaces/notification/Notification';
import { PromisePool } from '../../utils/PromisePool';

export class ReminderEngine {
  async execute(userId: string): Promise<void> {
    const registry = NotificationProviderRegistry.getInstance();
    const providers = registry.getProviders();

    let allReminders: Reminder[] = [];

    // 1. Concurrent Provider Execution
    const results = await PromisePool.mapSettled(
      providers,
      async (provider) => {
        const reminders = await provider.getReminders(userId);
        EventBus.getInstance().publish('Notification:ReminderGenerated', {
          provider: provider.constructor.name,
          count: reminders.length
        });
        return reminders;
      },
      { concurrency: 5 }
    );

    for (const result of results) {
      if (result.status === 'fulfilled') {
        allReminders = allReminders.concat(result.value);
      } else {
        console.error(`Provider failed to fetch reminders`, result.reason);
      }
    }

    // 2. Sort by Priority & Date
    allReminders.sort((a, b) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      return a.scheduledFor.getTime() - b.scheduledFor.getTime();
    });

    // 3. Transformation & Persistence (Deduplication happens in DB unique index via Factory)
    for (const reminder of allReminders) {
      await NotificationFactory.createFromReminder(userId, reminder);
    }
  }
}
