import { Router } from 'express';
import { getEntity, getContext, getRelationships, rebuildGraph, getStatistics, getHealth } from './controllers/graph.controller';
import { requireAuth } from '../../middlewares/requireAuth';

const router = Router();

router.use(requireAuth);

router.get('/health', getHealth);
router.get('/statistics', getStatistics);
router.get('/entity/:id', getEntity);
router.get('/context/:id', getContext);
router.get('/relationships/:id', getRelationships);
router.post('/rebuild', rebuildGraph);

export default router;
