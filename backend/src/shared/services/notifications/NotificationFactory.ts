import { Reminder, NotificationType, NotificationActionEnum } from '../../interfaces/notification/Notification';
import { NotificationModel, INotification } from '../../../modules/notifications/models/Notification';
import { EventBus } from '../EventBus';

export class NotificationFactory {
  static async createFromReminder(userId: string, reminder: Reminder): Promise<INotification | null> {
    try {
      const notification = await NotificationModel.findOneAndUpdate(
        {
          userId,
          providerName: reminder.providerName,
          entityType: reminder.entityType,
          entityId: reminder.entityId,
          notificationType: reminder.notificationType,
          scheduledFor: reminder.scheduledFor
        },
        {
          $setOnInsert: {
            title: reminder.title,
            subtitle: reminder.subtitle,
            description: reminder.description,
            priority: reminder.priority,
            actions: reminder.actions || [],
            deepLink: reminder.deepLink
          }
        },
        { upsert: true, new: true, rawResult: true }
      );

      const rawNotification = notification as any;
      if (rawNotification.lastErrorObject?.updatedExisting === false) {
        EventBus.getInstance().publish('Notification:NotificationCreated', {
          notificationId: rawNotification.value?._id,
          userId,
          category: 'Reminder'
        });
      }

      return rawNotification.value;
    } catch (error) {
      console.error('Failed to create notification from reminder', error);
      return null;
    }
  }

  static async createSyncConflictNotification(userId: string, data: { conflictCount: number; deviceId?: string }): Promise<INotification | null> {
    try {
      const scheduledFor = new Date();
      scheduledFor.setSeconds(0, 0); // Minute-level deduplication

      const notification = await NotificationModel.findOneAndUpdate(
        {
          userId,
          providerName: 'SyncEngine',
          entityType: 'SyncConflict',
          entityId: data.deviceId || 'global',
          notificationType: NotificationType.Warning,
          scheduledFor
        },
        {
          $setOnInsert: {
            title: 'Synchronization Conflict Detected',
            subtitle: `${data.conflictCount} item(s) require manual reconciliation`,
            description: 'Offline mutations conflict with newer cloud records. Open the Conflict Resolution center to choose which version to preserve.',
            priority: 4,
            actions: [
              { label: 'Resolve Conflicts', actionType: NotificationActionEnum.Navigate, payload: { stack: 'Sync', screen: 'ConflictResolution' } }
            ],
            deepLink: 'lifeos://sync/conflicts'
          }
        },
        { upsert: true, new: true, rawResult: true }
      );

      return (notification as any)?.value;
    } catch (error) {
      console.error('Failed to create sync conflict notification', error);
      return null;
    }
  }

  static async createAutomationFailureNotification(userId: string, data: { workflowName: string; workflowId: string; error: string }): Promise<INotification | null> {
    try {
      const scheduledFor = new Date();
      scheduledFor.setSeconds(0, 0);

      const notification = await NotificationModel.findOneAndUpdate(
        {
          userId,
          providerName: 'AutomationEngine',
          entityType: 'Workflow',
          entityId: data.workflowId,
          notificationType: NotificationType.Warning,
          scheduledFor
        },
        {
          $setOnInsert: {
            title: `Workflow Failed: ${data.workflowName}`,
            subtitle: 'Automated execution stopped due to an error',
            description: data.error || 'Execution encountered an unhandled step error.',
            priority: 3,
            actions: [
              { label: 'View Logs', actionType: NotificationActionEnum.Open, payload: { stack: 'Workflows', screen: 'WorkflowExecutions' } }
            ],
            deepLink: `lifeos://workflows/${data.workflowId}`
          }
        },
        { upsert: true, new: true, rawResult: true }
      );

      return (notification as any)?.value;
    } catch (error) {
      console.error('Failed to create automation failure notification', error);
      return null;
    }
  }

  static async createIntelligenceNotification(userId: string, data: { title: string; subtitle?: string; domain: string; entityId?: string }): Promise<INotification | null> {
    try {
      const scheduledFor = new Date();
      scheduledFor.setSeconds(0, 0);

      const notification = await NotificationModel.findOneAndUpdate(
        {
          userId,
          providerName: 'IntelligenceEngine',
          entityType: data.domain,
          entityId: data.entityId || 'anomaly',
          notificationType: NotificationType.Recommendation,
          scheduledFor
        },
        {
          $setOnInsert: {
            title: data.title,
            subtitle: data.subtitle || 'Proactive domain recommendation',
            description: 'LifeOS Intelligence detected a pattern or recommendation for your lifestyle profile.',
            priority: 2,
            actions: [
              { label: 'View Insight', actionType: NotificationActionEnum.Navigate, payload: { stack: 'Intelligence', screen: 'IntelligenceHome' } }
            ],
            deepLink: 'lifeos://intelligence'
          }
        },
        { upsert: true, new: true, rawResult: true }
      );

      return (notification as any)?.value;
    } catch (error) {
      console.error('Failed to create intelligence notification', error);
      return null;
    }
  }

  static async createSecurityNotification(userId: string, data: { alertType: string; description: string }): Promise<INotification | null> {
    try {
      const scheduledFor = new Date();
      scheduledFor.setSeconds(0, 0);

      const notification = await NotificationModel.findOneAndUpdate(
        {
          userId,
          providerName: 'SecurityEngine',
          entityType: 'SecurityAlert',
          entityId: data.alertType,
          notificationType: NotificationType.Critical,
          scheduledFor
        },
        {
          $setOnInsert: {
            title: `Security Alert: ${data.alertType}`,
            subtitle: 'Critical account security notification',
            description: data.description,
            priority: 5,
            actions: [
              { label: 'Review Security', actionType: NotificationActionEnum.Navigate, payload: { stack: 'Security', screen: 'SecurityOverview' } }
            ],
            deepLink: 'lifeos://security'
          }
        },
        { upsert: true, new: true, rawResult: true }
      );

      return (notification as any)?.value;
    } catch (error) {
      console.error('Failed to create security notification', error);
      return null;
    }
  }

  static async createProactiveNotification(userId: string, data: { title: string; subtitle?: string; description?: string; domain: string; priority?: number; deepLink?: string; workspaceId?: string }): Promise<INotification | null> {
    try {
      const scheduledFor = new Date();
      scheduledFor.setSeconds(0, 0); // Deduplication bucket per minute

      const notification = await NotificationModel.findOneAndUpdate(
        {
          userId,
          providerName: 'ProactiveIntelligence',
          entityType: data.domain,
          entityId: data.title,
          scheduledFor
        },
        {
          $setOnInsert: {
            title: data.title,
            subtitle: data.subtitle || 'Proactive Alert',
            description: data.description || 'LifeOS proactive notification',
            priority: data.priority || 3,
            actions: [
              { label: 'View', actionType: NotificationActionEnum.Navigate, payload: { stack: data.domain, screen: 'Home' } }
            ],
            deepLink: data.deepLink || `lifeos://${data.domain.toLowerCase()}`
          }
        },
        { upsert: true, new: true, rawResult: true }
      );

      return (notification as any)?.value;
    } catch (error) {
      console.error('Failed to create proactive notification', error);
      return null;
    }
  }

  static async suppressStaleNotifications(userId: string, maxAgeDays = 7): Promise<number> {
    try {
      const cutoff = new Date(Date.now() - maxAgeDays * 24 * 60 * 60 * 1000);
      const res = await NotificationModel.updateMany(
        { userId, isRead: false, createdAt: { $lt: cutoff } },
        { isRead: true, isDismissed: true }
      );
      return res.modifiedCount || 0;
    } catch (error) {
      console.error('Failed to suppress stale notifications', error);
      return 0;
    }
  }

  static initializeEventBusListeners() {
    const bus = EventBus.getInstance();

    bus.subscribe('Sync:ConflictDetected', async (event: any) => {
      const userId = event.userId;
      if (!userId) return;
      await NotificationFactory.createSyncConflictNotification(userId, {
        conflictCount: event.count || 1,
        deviceId: event.deviceId
      });
    });

    bus.subscribe('Workflow:ExecutionFailed', async (event: any) => {
      const userId = event.userId;
      if (!userId) return;
      await NotificationFactory.createAutomationFailureNotification(userId, {
        workflowName: event.workflowName || 'Automation Task',
        workflowId: event.workflowId || 'wf_123',
        error: event.error || 'Execution failed'
      });
    });

    bus.subscribe('Intelligence:AnomalyDetected', async (event: any) => {
      const userId = event.userId;
      if (!userId) return;
      await NotificationFactory.createIntelligenceNotification(userId, {
        title: event.title || 'Anomaly Detected',
        subtitle: event.description,
        domain: event.domain || 'general',
        entityId: event.entityId
      });
    });

    bus.subscribe('Security:Alert', async (event: any) => {
      const userId = event.userId;
      if (!userId) return;
      await NotificationFactory.createSecurityNotification(userId, {
        alertType: event.alertType || 'Unauthorized Access Attempt',
        description: event.description || 'A security event was logged on your account.'
      });
    });
  }
}
