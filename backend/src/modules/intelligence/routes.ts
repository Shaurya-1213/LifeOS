import { Router } from 'express';
import { requireAuth } from '../../core/auth/auth';
import { IntelligenceController } from './controllers/intelligence.controller';

const router = Router();
const controller = new IntelligenceController();

router.use(requireAuth);

router.get('/', controller.getIntelligence.bind(controller));
router.get('/dashboard', controller.getDashboard.bind(controller));
router.get('/daily-brief', controller.getDailyBrief.bind(controller));
router.get('/personal-state', controller.getPersonalState.bind(controller));
router.get('/daily-plan', controller.getDailyPlan.bind(controller));
router.get('/focus', controller.getFocusNow.bind(controller));
router.get('/opportunities', controller.getOpportunities.bind(controller));
router.get('/attention', controller.getAttention.bind(controller));
router.get('/insights', controller.getInsights.bind(controller));
router.get('/trends', controller.getTrends.bind(controller));
router.get('/patterns', controller.getPatterns.bind(controller));
router.get('/anomalies', controller.getAnomalies.bind(controller));
router.get('/recommendations', controller.getRecommendations.bind(controller));
router.post('/refresh', controller.refreshIntelligence.bind(controller));
router.patch('/recommendations/:id/accept', controller.acceptRecommendation.bind(controller));
router.patch('/recommendations/:id/complete', controller.completeRecommendation.bind(controller));
router.patch('/recommendations/:id/ignore', controller.ignoreRecommendation.bind(controller));
router.patch('/:id/dismiss', controller.dismissInsight.bind(controller));
router.patch('/:id/snooze', controller.snoozeInsight.bind(controller));

import { EntityRegistry } from '../../shared/services/EntityRegistry';
import { IntelligenceSearchProvider } from '../../shared/services/intelligence/IntelligenceSearchProvider';
import { TimelineProviderRegistry } from '../../shared/services/timeline/TimelineProviderRegistry';
import { IntelligenceTimelineProvider } from '../../shared/services/intelligence/IntelligenceTimelineProvider';
import { GraphProviderRegistry } from '../../shared/services/graph/GraphProviderRegistry';
import { IntelligenceGraphProvider } from '../../shared/services/intelligence/IntelligenceGraphProvider';

EntityRegistry.getInstance().registerSearchProvider('Intelligence', new IntelligenceSearchProvider());
TimelineProviderRegistry.getInstance().register(new IntelligenceTimelineProvider());
GraphProviderRegistry.getInstance().register('Intelligence', new IntelligenceGraphProvider() as any);

export default router;
