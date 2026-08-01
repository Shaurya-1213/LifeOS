import { Router } from 'express';
import { getNotifications, markAsRead, dismiss, complete } from './controllers/notification.controller';
import { requireAuth } from '../../middlewares/requireAuth';

const router = Router();

router.use(requireAuth);

router.get('/', getNotifications);
router.patch('/:id/read', markAsRead);
router.patch('/:id/dismiss', dismiss);
router.patch('/:id/complete', complete);

export default router;
