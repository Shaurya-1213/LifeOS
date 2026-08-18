import { Router } from 'express';
import {
  getStatus,
  pullChanges,
  pushChanges,
  getConflicts,
  detectConflict,
  resolveConflict,
  discardConflict
} from './controllers/sync.controller';
import { requireAuth } from '../../core/auth/auth';

const router = Router();

router.use(requireAuth);

router.get('/status', getStatus);
router.post('/pull', pullChanges);
router.post('/push', pushChanges);
router.get('/conflicts', getConflicts);
router.get('/conflicts/pending', getConflicts);
router.post('/conflicts/detect', detectConflict);
router.post('/conflicts/:id/resolve', resolveConflict);
router.post('/conflicts/:id/discard', discardConflict);
router.post('/resolve/:id', resolveConflict);

export default router;
