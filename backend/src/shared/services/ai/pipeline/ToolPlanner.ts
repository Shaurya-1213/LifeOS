import { ToolRegistry } from '../registries/ToolRegistry';
import { IAITool } from '../../../interfaces/ai/AI';

export class ToolPlanner {
  static plan(prompt: string, intentDomains: string[]): IAITool[] {
    const registry = ToolRegistry.getInstance();
    const allTools = registry.getAllTools();
    
    // Stub: Return a subset of tools based on intent
    // If we detect travel intent, include TravelTool and SearchTool
    return allTools.filter(tool => {
      if (tool.name === 'SearchTool') return true;
      if (intentDomains.includes('Travel') && tool.name === 'TravelTool') return true;
      return false;
    });
  }
}
