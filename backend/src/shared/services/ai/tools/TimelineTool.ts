import { IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { TimelineEngine } from '../../timeline/TimelineEngine';

export class TimelineTool implements IAITool {
  name = 'TimelineTool';
  description = 'Retrieves the unified chronological activity feed of the user. Use this to summarize recent activity, find out what happened on a certain day, or understand historical context.';
  parametersSchema = { dateStr: 'string', limit: 'number', category: 'string' };
  permissions: 'read' | 'write' | 'none' = 'read';

  async execute(args: any): Promise<ToolResult> {
    const start = performance.now();
    const userId = 'user123'; // Assume injected by session
    
    // AI does NOT query DB directly. It uses the TimelineEngine.
    const filter: any = {};
    if (args.category) filter.provider = args.category;
    
    const result = await TimelineEngine.queryTimeline(userId, filter);

    return {
      toolName: this.name,
      status: 'success',
      executionTime: performance.now() - start,
      confidence: 1.0,
      data: result.grouped // Give the LLM the grouped data so it understands chronology easily
    };
  }
}

// Stubs for future AI interfaces
export class TimelineSummaryTool {}
export class TimelineInsightTool {}
export class TimelineRecommendationTool {}
