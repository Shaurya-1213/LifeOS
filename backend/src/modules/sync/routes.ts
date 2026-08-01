import { Router } from 'express';
import { getStatus, pullChanges, pushChanges, getConflicts, resolveConflict } from './controllers/sync.controller';
import { requireAuth } from '../../middlewares/requireAuth';

const router = Router();

router.use(requireAuth);

router.get('/status', getStatus);
router.post('/pull', pullChanges);
router.post('/push', pushChanges);
router.get('/conflicts', getConflicts);
router.post('/resolve/:id', resolveConflict);

export default router;
