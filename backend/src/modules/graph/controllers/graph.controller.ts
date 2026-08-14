import { Request, Response } from 'express';
import { KnowledgeGraphEngine } from '../../../shared/services/graph/KnowledgeGraphEngine';
import { ContextEngine } from '../../../shared/services/graph/ContextEngine';
import { GraphNodeModel } from '../models/GraphNode';
import { GraphEdgeModel } from '../models/GraphEdge';
import { GraphQuery } from '../../../shared/interfaces/graph/Graph';

export const getEntity = async (req: Request, res: Response) => {
  try {
    const node = await GraphNodeModel.findOne({ userId: 'user123', entityId: req.params.id });
    res.status(200).json({ success: true, data: node });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getContext = async (req: Request, res: Response) => {
  try {
    const engine = new ContextEngine();
    const query: GraphQuery = { 
      originEntityId: req.params.id as string, 
      hydrate: req.query.hydrate === 'true' 
    };
    const context = await engine.getContext('user123', query);
    res.status(200).json({ success: true, data: context });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getRelationships = async (req: Request, res: Response) => {
  try {
    const edges = await GraphEdgeModel.find({ 
      userId: 'user123', 
      isActive: true,
      $or: [{ source: req.params.id }, { target: req.params.id }] 
    });
    res.status(200).json({ success: true, data: edges });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const rebuildGraph = async (req: Request, res: Response) => {
  try {
    const engine = new KnowledgeGraphEngine();
    await engine.rebuildGraph('user123');
    res.status(200).json({ success: true, message: 'Graph rebuild triggered' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getStatistics = async (req: Request, res: Response) => {
  try {
    const engine = new KnowledgeGraphEngine();
    const stats = await engine.getStatistics('user123');
    res.status(200).json({ success: true, data: stats });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getHealth = async (req: Request, res: Response) => {
  res.status(200).json({ success: true, data: { status: 'healthy', version: '1.0' } });
};
