import { Router } from 'express';
import { getTimeline, getCollections } from './controllers/timeline.controller';
import { requireAuth } from '../../middlewares/requireAuth';

const router = Router();

router.use(requireAuth);

router.get('/', getTimeline);
router.get('/collections', getCollections);

export default router;
