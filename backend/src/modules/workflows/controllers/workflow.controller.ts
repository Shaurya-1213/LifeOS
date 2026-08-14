import { Request, Response } from 'express';
import { WorkflowModel } from '../models/Workflow';
import { WorkflowExecutionModel } from '../models/WorkflowExecution';
import { WorkflowTemplateModel } from '../models/WorkflowTemplate';
import { AutomationEngine } from '../../../shared/services/workflows/AutomationEngine';

export const getWorkflows = async (req: Request, res: Response) => {
  try {
    const workflows = await WorkflowModel.find({ userId: 'user123' }).sort({ updatedAt: -1 });
    res.status(200).json({ success: true, data: workflows });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getWorkflow = async (req: Request, res: Response) => {
  try {
    const workflow = await WorkflowModel.findOne({ _id: req.params.id, userId: 'user123' });
    res.status(200).json({ success: true, data: workflow });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createWorkflow = async (req: Request, res: Response) => {
  try {
    const workflow = await WorkflowModel.create({ ...req.body, userId: 'user123' });
    res.status(201).json({ success: true, data: workflow });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const executeWorkflow = async (req: Request, res: Response) => {
  try {
    const engine = new AutomationEngine();
    // Non-blocking async execution
    engine.executeWorkflow(req.params.id as string, 'user123', req.body.payload || {}).catch(console.error);
    res.status(202).json({ success: true, message: 'Workflow execution triggered' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getExecutions = async (req: Request, res: Response) => {
  try {
    const executions = await WorkflowExecutionModel.find({ userId: 'user123' }).sort({ startedAt: -1 }).limit(50);
    res.status(200).json({ success: true, data: executions });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getTemplates = async (req: Request, res: Response) => {
  try {
    const templates = await WorkflowTemplateModel.find();
    res.status(200).json({ success: true, data: templates });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
