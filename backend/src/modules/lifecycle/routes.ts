import { Router } from 'express';
import { requireAuth } from '../../core/auth/auth';
import { LifecycleController } from './controllers/lifecycle.controller';

const router = Router();
const lifecycleController = new LifecycleController();

router.use(requireAuth);

router.post('/archive/:entityType/:id', lifecycleController.archive);
router.post('/restore/:entityType/:id', lifecycleController.restore);
router.get('/archived', lifecycleController.getArchived);
router.get('/recently-deleted', lifecycleController.getRecentlyDeleted);
router.delete('/permanent/:entityType/:id', lifecycleController.permanentDelete);

export default router;
