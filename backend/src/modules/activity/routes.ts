import { Router } from 'express';
import { requireAuth } from '../../core/auth/auth';
import { ActivityController } from './controllers/activity.controller';

const router = Router();
const activityController = new ActivityController();

router.use(requireAuth);

router.get('/', activityController.getFeed);
router.get('/recently-viewed', activityController.getRecentlyViewed);
router.post('/view', activityController.recordView);

export default router;

