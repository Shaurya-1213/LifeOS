import { IAITool, ToolResult } from '../../../interfaces/ai/AI';
import { GraphSearchProvider } from '../../../../modules/graph/services/GraphSearchProvider';

export class SearchTool implements IAITool {
  name = 'SearchTool';
  description = 'Searches the global index for entities matching a query';
  parametersSchema = { query: 'string' };
  permissions: 'read' | 'write' | 'none' = 'read';

  async execute(args: any): Promise<ToolResult> {
    const start = performance.now();
    const provider = new GraphSearchProvider(); // Reusing the search provider logic securely
    
    // Stub
    const data = await provider.search(args.query || 'default');

    return {
      toolName: this.name,
      status: 'success',
      executionTime: performance.now() - start,
      confidence: 0.9,
      data
    };
  }
}
