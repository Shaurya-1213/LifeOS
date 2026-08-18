import { Router } from 'express';
import {
  getWorkflows,
  getWorkflow,
  createWorkflow,
  updateWorkflow,
  toggleWorkflow,
  executeWorkflow,
  getExecutions,
  getExecution,
  approveExecution,
  rejectExecution,
  retryExecution,
  getTemplates
} from './controllers/workflow.controller';
import { requireAuth } from '../../core/auth/auth';

const router = Router();

router.use(requireAuth);

router.get('/', getWorkflows);
router.post('/', createWorkflow);
router.get('/templates', getTemplates);
router.get('/executions', getExecutions);
router.get('/executions/:id', getExecution);
router.post('/executions/:id/approve', approveExecution);
router.post('/executions/:id/reject', rejectExecution);
router.post('/executions/:id/retry', retryExecution);

router.get('/:id', getWorkflow);
router.put('/:id', updateWorkflow);
router.patch('/:id/toggle', toggleWorkflow);
router.post('/:id/execute', executeWorkflow);

export default router;
