import { Router } from 'express';
import {
  getNotifications,
  markAsRead,
  markAllAsRead,
  dismiss,
  complete,
  deleteNotification,
} from './controllers/notification.controller';
import { requireAuth } from '../../core/auth/auth';

const router = Router();

router.use(requireAuth);

router.get('/', getNotifications);
router.post('/read-all', markAllAsRead);
router.patch('/:id/read', markAsRead);
router.patch('/:id/dismiss', dismiss);
router.patch('/:id/complete', complete);
router.delete('/:id', deleteNotification);

export default router;
