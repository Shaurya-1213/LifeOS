import { Router } from 'express';
import { requireAuth } from '../../core/auth/auth';
import { PersonalizationController } from './controllers/personalization.controller';

const router = Router();
const controller = new PersonalizationController();

router.use(requireAuth);

router.get('/profile', controller.getProfile.bind(controller));
router.get('/context', controller.getContext.bind(controller));
router.get('/preferences', controller.getPreferences.bind(controller));
router.patch('/preferences', controller.updatePreferences.bind(controller));
router.get('/affinities', controller.getAffinities.bind(controller));
router.get('/signals', controller.getSignals.bind(controller));
router.post('/signals', controller.recordSignal.bind(controller));
router.post('/reset', controller.resetPersonalization.bind(controller));

// Placeholder for missing routes like /dashboard and /snapshot and /health
router.get('/dashboard', (req, res) => res.json({ success: true, data: {} }));
router.get('/snapshot', (req, res) => res.json({ success: true, data: {} }));
router.get('/health', (req, res) => res.json({ success: true, data: { status: 'ok' } }));

export default router;
