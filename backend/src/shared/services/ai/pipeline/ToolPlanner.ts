import { ToolRegistry } from '../registries/ToolRegistry';
import { IAITool } from '../../../interfaces/ai/AI';

export interface PlannedToolExecution {
  tool: IAITool;
  args: any;
}

export class ToolPlanner {
  static plan(prompt: string, intentDomains: string[]): PlannedToolExecution[] {
    const registry = ToolRegistry.getInstance();
    const planned: PlannedToolExecution[] = [];

    const lower = prompt.toLowerCase();

    // Map intent domains to registered tools
    for (const domain of intentDomains) {
      switch (domain) {
        case 'Search': {
          const tool = registry.getTool('SearchTool');
          if (tool) {
            planned.push({ tool, args: { query: prompt } });
          }
          break;
        }

        case 'Timeline': {
          const tool = registry.getTool('TimelineTool');
          if (tool) {
            planned.push({ tool, args: { limit: 10 } });
          }
          break;
        }

        case 'Insights': {
          const tool = registry.getTool('InsightsTool');
          if (tool) {
            const action = lower.includes('pattern') ? 'GET_PATTERNS' : 'GET_INSIGHTS';
            planned.push({ tool, args: { action, limit: 5 } });
          }
          break;
        }

        case 'Trends': {
          const tool = registry.getTool('TrendsTool');
          if (tool) {
            planned.push({ tool, args: { limit: 5 } });
          }
          break;
        }

        case 'Recommendations': {
          const tool = registry.getTool('RecommendationsTool');
          if (tool) {
            planned.push({ tool, args: { limit: 5 } });
          }
          break;
        }

        case 'Personalization': {
          const tool = registry.getTool('PersonalizationTool');
          if (tool) {
            planned.push({ tool, args: { action: 'GET_CONTEXT' } });
          }
          break;
        }

        case 'Security': {
          const tool = registry.getTool('SecurityTool');
          if (tool) {
            const action = lower.includes('alert') ? 'GET_ALERTS' : 'GET_HEALTH';
            planned.push({ tool, args: { action } });
          }
          break;
        }

        case 'Sync': {
          const tool = registry.getTool('SyncTool');
          if (tool) {
            planned.push({ tool, args: {} });
          }
          break;
        }

        case 'Automation': {
          const tool = registry.getTool('AutomationTool');
          if (tool) {
            planned.push({ tool, args: { trigger: prompt, actions: [] } });
          }
          break;
        }
      }
    }

    // De-duplicate tools by name
    const seen = new Set<string>();
    return planned.filter(item => {
      if (seen.has(item.tool.name)) return false;
      seen.add(item.tool.name);
      return true;
    });
  }
}
