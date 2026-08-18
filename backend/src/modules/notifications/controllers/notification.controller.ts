import { Request, Response } from 'express';
import { NotificationModel } from '../models/Notification';
import { ReminderStatus } from '../../../shared/interfaces/notification/Notification';
import { EventBus } from '../../../shared/services/EventBus';

export const getNotifications = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const { status, unreadOnly, provider } = req.query;

    const filter: any = { userId };

    // Apply workspace scoping
    if (workspaceId && workspaceId !== 'default') {
      filter.workspaceId = workspaceId;
    }

    if (unreadOnly === 'true') {
      filter.status = ReminderStatus.Pending;
    } else if (status) {
      filter.status = status;
    }

    if (provider) {
      filter.providerName = provider;
    }

    const notifications = await NotificationModel.find(filter).sort({ scheduledFor: -1 }).limit(50);
    res.status(200).json({ success: true, data: notifications });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const markAsRead = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const notification = await NotificationModel.findOneAndUpdate(
      { _id: req.params.id, userId },
      { status: ReminderStatus.Read, readAt: new Date() },
      { new: true }
    );
    if (notification) {
      EventBus.getInstance().publish('Notification:NotificationRead', { notificationId: req.params.id, userId });
    }
    res.status(200).json({ success: true, data: notification });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const markAllAsRead = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const result = await NotificationModel.updateMany(
      { userId, status: ReminderStatus.Pending },
      { status: ReminderStatus.Read, readAt: new Date() }
    );
    EventBus.getInstance().publish('Notification:AllNotificationsRead', { userId, count: result.modifiedCount });
    res.status(200).json({ success: true, message: 'All notifications marked as read', data: { modifiedCount: result.modifiedCount } });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const dismiss = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const notification = await NotificationModel.findOneAndUpdate(
      { _id: req.params.id, userId },
      { status: ReminderStatus.Dismissed, dismissedAt: new Date() },
      { new: true }
    );
    EventBus.getInstance().publish('Notification:NotificationDismissed', { notificationId: req.params.id, userId });
    res.status(200).json({ success: true, data: notification });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const complete = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const notification = await NotificationModel.findOneAndUpdate(
      { _id: req.params.id, userId },
      { status: ReminderStatus.Completed, completedAt: new Date() },
      { new: true }
    );
    EventBus.getInstance().publish('Notification:ReminderCompleted', { notificationId: req.params.id, userId });
    res.status(200).json({ success: true, data: notification });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteNotification = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    await NotificationModel.deleteOne({ _id: req.params.id, userId });
    res.status(200).json({ success: true, message: 'Notification deleted' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
