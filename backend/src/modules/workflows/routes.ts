import { Router } from 'express';
import { getWorkflows, getWorkflow, createWorkflow, executeWorkflow, getExecutions, getTemplates } from './controllers/workflow.controller';
import { requireAuth } from '../../middlewares/requireAuth';

const router = Router();

router.use(requireAuth);

router.get('/', getWorkflows);
router.post('/', createWorkflow);
router.get('/templates', getTemplates);
router.get('/executions', getExecutions);
router.get('/:id', getWorkflow);
router.post('/:id/execute', executeWorkflow);

export default router;
