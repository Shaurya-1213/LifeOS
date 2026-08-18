export enum NotificationType {
  Reminder = 'Reminder',
  Warning = 'Warning',
  Information = 'Information',
  Success = 'Success',
  Critical = 'Critical',
  System = 'System',
  Recommendation = 'Recommendation',
  Announcement = 'Announcement'
}

export enum ReminderStatus {
  Pending = 'Pending',
  Triggered = 'Triggered',
  Read = 'Read',
  Completed = 'Completed',
  Dismissed = 'Dismissed',
  Expired = 'Expired',
  Snoozed = 'Snoozed'
}

export enum NotificationActionEnum {
  Open = 'Open',
  Complete = 'Complete',
  Dismiss = 'Dismiss',
  Snooze = 'Snooze',
  Reschedule = 'Reschedule',
  Call = 'Call',
  Navigate = 'Navigate',
  Pay = 'Pay',
  Renew = 'Renew'
}

export interface NotificationAction {
  label: string;
  actionType: NotificationActionEnum;
  payload?: any;
}

export interface Reminder {
  providerName: string;
  entityType: string;
  entityId: string;
  notificationType: NotificationType;
  title: string;
  subtitle?: string;
  description?: string;
  priority: number;
  scheduledFor: Date;
  actions?: NotificationAction[];
  deepLink?: string;
  workspaceId?: string;
}

export interface INotificationProvider {
  getReminders(userId: string): Promise<Reminder[]>;
  health(): Promise<boolean>;
}
