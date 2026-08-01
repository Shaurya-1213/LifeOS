import { Router } from 'express';
import healthRoutes from './health';
import financeRoutes from '../modules/finance/routes';
import productivityRoutes from '../modules/productivity/routes';
import { mockLogin } from '../core/auth/auth.controller';
import { validateRequest } from '../middleware/validate';
import { z } from 'zod';

const router = Router();

router.use('/health', healthRoutes);

const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
  }),
});

router.use('/finance', financeRoutes);
router.use('/productivity', productivityRoutes);
router.post('/auth/login', validateRequest(loginSchema), mockLogin);

export default router;
