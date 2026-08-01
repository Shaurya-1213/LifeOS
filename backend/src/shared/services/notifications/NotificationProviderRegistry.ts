import { INotificationProvider } from '../../interfaces/notification/Notification';

export class NotificationProviderRegistry {
  private static instance: NotificationProviderRegistry;
  private providers: Map<string, INotificationProvider> = new Map();

  private constructor() {}

  public static getInstance(): NotificationProviderRegistry {
    if (!NotificationProviderRegistry.instance) {
      NotificationProviderRegistry.instance = new NotificationProviderRegistry();
    }
    return NotificationProviderRegistry.instance;
  }

  public register(id: string, provider: INotificationProvider): void {
    this.providers.set(id, provider);
  }

  public unregister(id: string): void {
    this.providers.delete(id);
  }

  public getProviders(): INotificationProvider[] {
    return Array.from(this.providers.values());
  }
}
