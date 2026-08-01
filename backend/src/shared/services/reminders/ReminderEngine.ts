import { NotificationProviderRegistry } from '../notifications/NotificationProviderRegistry';
import { NotificationFactory } from '../notifications/NotificationFactory';
import { EventBus } from '../EventBus';
import { Reminder } from '../../interfaces/notification/Notification';

export class ReminderEngine {
  async execute(userId: string): Promise<void> {
    const registry = NotificationProviderRegistry.getInstance();
    const providers = registry.getProviders();

    let allReminders: Reminder[] = [];

    // 1. Concurrent Provider Execution
    await Promise.all(providers.map(async (provider) => {
      try {
        const reminders = await provider.getReminders(userId);
        allReminders = allReminders.concat(reminders);
        
        EventBus.getInstance().publish('Notification:ReminderGenerated', {
          provider: provider.constructor.name,
          count: reminders.length
        });
      } catch (error) {
        console.error(`Provider failed to fetch reminders`, error);
      }
    }));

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
