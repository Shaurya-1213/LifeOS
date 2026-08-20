import { Request, Response } from 'express';
import { WorkflowModel } from '../models/Workflow';
import { WorkflowExecutionModel } from '../models/WorkflowExecution';
import { WorkflowTemplateModel } from '../models/WorkflowTemplate';
import { AutomationEngine } from '../../../shared/services/workflows/AutomationEngine';
import { ConfirmationGateService } from '../../../shared/services/workflows/ConfirmationGateService';
import { AutomationDeadLetterService } from '../../../shared/services/workflows/AutomationDeadLetterService';
import { AutomationControlService } from '../../../shared/services/workflows/AutomationControlService';

export const getWorkflows = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const filter: any = { userId };
    if (workspaceId !== 'default') {
      filter.$or = [{ workspaceId }, { workspaceId: 'default' }];
    }

    const rawLimit = req.query.limit ? parseInt(req.query.limit as string, 10) : 50;
    const limit = Math.max(1, Math.min(rawLimit, 100));
    const skip = req.query.skip ? Math.max(0, parseInt(req.query.skip as string, 10)) : 0;

    const workflows = await WorkflowModel.find(filter).sort({ updatedAt: -1 }).skip(skip).limit(limit).lean();
    res.status(200).json({ success: true, data: workflows });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getWorkflow = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const id = req.params.id as string;
    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const workflow = await WorkflowModel.findOne({ _id: id, userId }).lean();
    if (!workflow) {
      return res.status(404).json({ success: false, message: 'Workflow not found' });
    }

    if (workflow.workspaceId !== workspaceId && workspaceId !== 'default' && workflow.workspaceId !== 'default') {
      return res.status(403).json({ success: false, message: 'Cross-workspace workflow access forbidden' });
    }

    res.status(200).json({ success: true, data: workflow });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createWorkflow = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const actions = (req.body.actions || []).map((action: any, idx: number) => ({
      ...action,
      id: action.id || `step_${idx}_${Date.now()}`,
      stepIndex: typeof action.stepIndex === 'number' ? action.stepIndex : idx
    }));

    const workflow = await WorkflowModel.create({
      ...req.body,
      actions,
      userId,
      workspaceId: req.body.workspaceId || workspaceId,
      createdBy: userId,
      updatedBy: userId,
    });
    res.status(201).json({ success: true, data: workflow });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateWorkflow = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const id = req.params.id as string;
    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const existing = await WorkflowModel.findOne({ _id: id, userId });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Workflow not found' });
    }

    if (existing.workspaceId !== workspaceId && workspaceId !== 'default' && existing.workspaceId !== 'default') {
      return res.status(403).json({ success: false, message: 'Cross-workspace update forbidden' });
    }

    Object.assign(existing, req.body, { updatedBy: userId, updatedAt: new Date() });
    await existing.save();

    res.status(200).json({ success: true, data: existing });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const toggleWorkflow = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const id = req.params.id as string;
    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const workflow = await WorkflowModel.findOne({ _id: id, userId });
    if (!workflow) {
      return res.status(404).json({ success: false, message: 'Workflow not found' });
    }

    if (workflow.workspaceId !== workspaceId && workspaceId !== 'default' && workflow.workspaceId !== 'default') {
      return res.status(403).json({ success: false, message: 'Cross-workspace toggle forbidden' });
    }

    workflow.isActive = !workflow.isActive;
    if (workflow.trigger) {
      workflow.trigger.enabled = workflow.isActive;
      workflow.markModified('trigger');
    }
    await workflow.save();

    res.status(200).json({ success: true, data: workflow });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const executeWorkflow = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const id = req.params.id as string;
    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const engine = new AutomationEngine();
    
    const isOffline = req.body.isOffline === true;
    
    const execution = await engine.executeWorkflow(
      id,
      userId,
      req.body.payload || {},
      {
        workspaceId,
        triggerType: 'MANUAL',
        initialVariables: req.body.variables,
        idempotencyKey: req.body.idempotencyKey || req.body.variables?.idempotencyKey,
        isOffline
      }
    );

    if (!execution) {
      return res.status(404).json({ success: false, message: 'Workflow not found or inactive' });
    }

    res.status(202).json({
      success: true,
      message: 'Workflow execution triggered',
      data: execution
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getExecutions = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const filter: any = { userId };
    if (workspaceId !== 'default') {
      filter.$or = [{ workspaceId }, { workspaceId: 'default' }];
    }
    if (req.query.status) {
      filter.status = req.query.status;
    }

    const rawLimit = req.query.limit ? parseInt(req.query.limit as string, 10) : 50;
    const limit = Math.max(1, Math.min(rawLimit, 100));
    const skip = req.query.skip ? Math.max(0, parseInt(req.query.skip as string, 10)) : 0;

    const executions = await WorkflowExecutionModel.find(filter)
      .sort({ startedAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();
      
    res.status(200).json({ success: true, data: executions });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getExecution = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const id = req.params.id as string;
    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const execution = await WorkflowExecutionModel.findOne({
      $or: [{ executionId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }],
      userId
    }).lean();

    if (!execution) {
      return res.status(404).json({ success: false, message: 'Execution not found' });
    }

    if (execution.workspaceId !== workspaceId && workspaceId !== 'default' && execution.workspaceId !== 'default') {
      return res.status(403).json({ success: false, message: 'Cross-workspace execution access forbidden' });
    }

    res.status(200).json({ success: true, data: execution });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getExecutionMetrics = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const filter: any = { userId };
    if (workspaceId !== 'default') {
      filter.$or = [{ workspaceId }, { workspaceId: 'default' }];
    }

    const executions = await WorkflowExecutionModel.find(filter).lean();
    
    const metrics = {
      total: executions.length,
      successful: executions.filter(e => e.status === 'COMPLETED').length,
      failed: executions.filter(e => e.status === 'FAILED').length,
      waitingConfirmation: executions.filter(e => e.status === 'WAITING_CONFIRMATION').length,
      waitingNetwork: executions.filter(e => e.status === 'WAITING_FOR_NETWORK').length,
      deadLetter: executions.filter(e => e.status === 'DEAD_LETTER').length,
      totalRetries: executions.reduce((acc, e) => acc + (e.metrics?.retries || 0), 0),
      avgDurationMs: executions.length > 0
        ? Math.round(executions.reduce((acc, e) => acc + (e.metrics?.executionTimeMs || 0), 0) / executions.length)
        : 0
    };

    res.status(200).json({ success: true, data: metrics });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getFailedExecutions = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const filter: any = { userId, status: 'FAILED' };
    if (workspaceId !== 'default') {
      filter.$or = [{ workspaceId }, { workspaceId: 'default' }];
    }

    const failed = await WorkflowExecutionModel.find(filter).sort({ completedAt: -1 }).limit(50).lean();
    res.status(200).json({ success: true, data: failed });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getWaitingExecutions = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const filter: any = { 
      userId, 
      status: { $in: ['WAITING_CONFIRMATION', 'WAITING_FOR_NETWORK'] } 
    };
    if (workspaceId !== 'default') {
      filter.$or = [{ workspaceId }, { workspaceId: 'default' }];
    }

    const waiting = await WorkflowExecutionModel.find(filter).sort({ startedAt: -1 }).limit(50).lean();
    res.status(200).json({ success: true, data: waiting });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getDeadLetterExecutions = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const deadLetters = await AutomationDeadLetterService.getDeadLetters(userId, workspaceId);
    res.status(200).json({ success: true, data: deadLetters });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const recoverExecution = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const id = req.params.id as string;
    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    
    // Recover dead-letter state
    const execution = await AutomationDeadLetterService.recover(id, userId, workspaceId);
    if (!execution) {
      return res.status(404).json({ success: false, message: 'Execution not found or not in dead-letter state' });
    }

    // Resume execution from failed step
    const engine = new AutomationEngine();
    const resumed = await engine.resumeExecution(id, userId, workspaceId);

    res.status(200).json({
      success: true,
      message: 'Execution recovered and resumed successfully',
      data: resumed || execution
    });
  } catch (error: any) {
    const statusCode = error.statusCode || (error.message?.includes('forbidden') ? 403 : 400);
    res.status(statusCode).json({ success: false, message: error.message });
  }
};

export const approveExecution = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const id = req.params.id as string;
    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const execution = await ConfirmationGateService.approve(id, userId, workspaceId);

    // Resume execution
    const engine = new AutomationEngine();
    const resumed = await engine.resumeExecution(id, userId, workspaceId);

    res.status(200).json({
      success: true,
      message: 'Execution confirmed and resumed',
      data: resumed || execution
    });
  } catch (error: any) {
    const statusCode = error.statusCode || (error.message?.includes('forbidden') ? 403 : 400);
    res.status(statusCode).json({ success: false, message: error.message });
  }
};

export const rejectExecution = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const id = req.params.id as string;
    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const execution = await ConfirmationGateService.reject(id, userId, workspaceId, req.body.reason);

    res.status(200).json({
      success: true,
      message: 'Execution cancelled',
      data: execution
    });
  } catch (error: any) {
    const statusCode = error.statusCode || (error.message?.includes('forbidden') ? 403 : 400);
    res.status(statusCode).json({ success: false, message: error.message });
  }
};

export const retryExecution = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const id = req.params.id as string;
    const workspaceId = (req.headers['x-workspace-id'] as string) || 'default';
    const engine = new AutomationEngine();
    const resumed = await engine.resumeExecution(id, userId, workspaceId);

    if (!resumed) {
      return res.status(404).json({ success: false, message: 'Execution not found or cannot be retried' });
    }

    res.status(200).json({
      success: true,
      message: 'Execution retry started',
      data: resumed
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getTemplates = async (req: Request, res: Response) => {
  try {
    const templates = await WorkflowTemplateModel.find().lean();
    res.status(200).json({ success: true, data: templates });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getOperationalStatus = async (req: Request, res: Response) => {
  try {
    const status = AutomationControlService.getInstance().getStatus();
    res.status(200).json({ success: true, data: status });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const setOperationalStatus = async (req: Request, res: Response) => {
  try {
    const { globalState, workspaceId, workspaceState, clearOverrides } = req.body;
    if (clearOverrides) {
      AutomationControlService.getInstance().reset();
    }
    if (globalState) {
      AutomationControlService.getInstance().setGlobalState(globalState);
    }
    if (workspaceId) {
      if (workspaceState) {
        AutomationControlService.getInstance().setWorkspaceState(workspaceId, workspaceState);
      } else {
        AutomationControlService.getInstance().clearWorkspaceOverride(workspaceId);
      }
    }
    const updated = AutomationControlService.getInstance().getStatus();
    res.status(200).json({ success: true, data: updated });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};
