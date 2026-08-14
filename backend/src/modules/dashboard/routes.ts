import { Router } from 'express';
import { getDashboard } from './controllers/dashboard.controller';
import { requireAuth } from '../../core/auth/auth';

const router = Router();

router.use(requireAuth);

router.get('/', getDashboard);

export default router;
