import { Request, Response } from 'express';
import { NotificationModel } from '../models/Notification';
import { ReminderStatus } from '../../../shared/interfaces/notification/Notification';
import { EventBus } from '../../../shared/services/EventBus';

export const getNotifications = async (req: Request, res: Response) => {
  try {
    const userId = 'user123';
    const notifications = await NotificationModel.find({ userId }).sort({ scheduledFor: -1 });
    res.status(200).json({ success: true, data: notifications });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const markAsRead = async (req: Request, res: Response) => {
  try {
    const notification = await NotificationModel.findByIdAndUpdate(
      req.params.id,
      { status: ReminderStatus.Read, readAt: new Date() },
      { new: true }
    );
    EventBus.getInstance().publish('Notification:NotificationRead', { notificationId: req.params.id });
    res.status(200).json({ success: true, data: notification });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const dismiss = async (req: Request, res: Response) => {
  try {
    const notification = await NotificationModel.findByIdAndUpdate(
      req.params.id,
      { status: ReminderStatus.Dismissed, dismissedAt: new Date() },
      { new: true }
    );
    EventBus.getInstance().publish('Notification:NotificationDismissed', { notificationId: req.params.id });
    res.status(200).json({ success: true, data: notification });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const complete = async (req: Request, res: Response) => {
  try {
    const notification = await NotificationModel.findByIdAndUpdate(
      req.params.id,
      { status: ReminderStatus.Completed, completedAt: new Date() },
      { new: true }
    );
    EventBus.getInstance().publish('Notification:ReminderCompleted', { notificationId: req.params.id });
    // Timeline events would be published here or listened to via EventBus
    res.status(200).json({ success: true, data: notification });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
