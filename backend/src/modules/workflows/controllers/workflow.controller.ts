import { Request, Response } from 'express';
import { WorkflowModel } from '../models/Workflow';
import { WorkflowExecutionModel } from '../models/WorkflowExecution';
import { WorkflowTemplateModel } from '../models/WorkflowTemplate';
import { AutomationEngine } from '../../../shared/services/workflows/AutomationEngine';
import { ConfirmationGateService } from '../../../shared/services/workflows/ConfirmationGateService';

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

    const workflows = await WorkflowModel.find(filter).sort({ updatedAt: -1 }).lean();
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
    const workflow = await WorkflowModel.create({
      ...req.body,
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

    const executions = await WorkflowExecutionModel.find(filter)
      .sort({ startedAt: -1 })
      .limit(50)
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
