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
  getExecutionMetrics,
  getFailedExecutions,
  getWaitingExecutions,
  getDeadLetterExecutions,
  recoverExecution,
  approveExecution,
  rejectExecution,
  retryExecution,
  getTemplates,
  getOperationalStatus,
  setOperationalStatus
} from './controllers/workflow.controller';
import { requireAuth } from '../../core/auth/auth';

const router = Router();

router.use(requireAuth);

router.get('/', getWorkflows);
router.post('/', createWorkflow);
router.get('/templates', getTemplates);

// Observability & Execution queue sub-routes (declared before :id)
router.get('/operational-status', getOperationalStatus);
router.post('/operational-status', setOperationalStatus);
router.get('/executions/metrics', getExecutionMetrics);
router.get('/executions/failed', getFailedExecutions);
router.get('/executions/waiting', getWaitingExecutions);
router.get('/executions/dead-letter', getDeadLetterExecutions);

router.get('/executions', getExecutions);
router.get('/executions/:id', getExecution);
router.post('/executions/:id/approve', approveExecution);
router.post('/executions/:id/reject', rejectExecution);
router.post('/executions/:id/retry', retryExecution);
router.post('/executions/:id/recover', recoverExecution);

router.get('/:id', getWorkflow);
router.put('/:id', updateWorkflow);
router.patch('/:id/toggle', toggleWorkflow);
router.post('/:id/execute', executeWorkflow);

export default router;
